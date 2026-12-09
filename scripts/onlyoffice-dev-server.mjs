import { createServer } from 'node:http'
import { createWriteStream } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { extname, resolve } from 'node:path'
import { randomUUID } from 'node:crypto'

const PORT = Number(process.env.ONLYOFFICE_CALLBACK_PORT || 3999)
const HOST_URL = process.env.ONLYOFFICE_HOST_URL || `http://host.docker.internal:${PORT}`
const ROOT = resolve(process.cwd(), '.onlyoffice-files')
await mkdir(ROOT, { recursive: true })

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,X-Filename')
}

function json(res, status, value) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(value))
}

function safeName(value) {
  return String(value || 'document.docx').replace(/[^\w.\-\u4e00-\u9fa5]/g, '_')
}

async function readBody(req, limit = 200 * 1024 * 1024) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) throw new Error('文件过大')
    chunks.push(chunk)
  }
  return Buffer.concat(chunks)
}

const server = createServer(async (req, res) => {
  cors(res)
  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)

  try {
    if (req.method === 'POST' && url.pathname === '/upload') {
      const name = safeName(decodeURIComponent(String(req.headers['x-filename'] || 'document.docx')))
      const id = randomUUID()
      const filename = `${id}-${name}`
      await writeFile(resolve(ROOT, filename), await readBody(req))
      json(res, 200, { url: `${HOST_URL}/files/${encodeURIComponent(filename)}`, name })
      return
    }

    if (req.method === 'POST' && url.pathname === '/callback') {
      const body = JSON.parse((await readBody(req, 2 * 1024 * 1024)).toString('utf8') || '{}')
      if ((body.status === 2 || body.status === 6) && body.url) {
        const source = String(body.url).replace('host.docker.internal', 'localhost')
        const response = await fetch(source)
        if (!response.ok) throw new Error(`下载失败（${response.status}）`)
        const filename = `${safeName(body.key || randomUUID())}.docx`
        await writeFile(resolve(ROOT, filename), Buffer.from(await response.arrayBuffer()))
      }
      json(res, 200, { error: 0 })
      return
    }

    if (req.method === 'GET' && url.pathname === '/proxy') {
      const target = url.searchParams.get('url')
      if (!target) {
        json(res, 400, { error: 'missing url' })
        return
      }
      const response = await fetch(String(target).replace('host.docker.internal', 'localhost'))
      const buffer = Buffer.from(await response.arrayBuffer())
      res.writeHead(response.status, {
        'Content-Type': response.headers.get('content-type') || 'application/octet-stream',
      })
      res.end(buffer)
      return
    }

    if (req.method === 'GET' && url.pathname.startsWith('/files/')) {
      const filename = safeName(decodeURIComponent(url.pathname.slice('/files/'.length)))
      const file = await readFile(resolve(ROOT, filename)).catch(() => null)
      if (!file) {
        json(res, 404, { error: 'not found' })
        return
      }
      res.writeHead(200, { 'Content-Type': 'application/octet-stream' })
      res.end(file)
      return
    }

    json(res, 404, { error: 'not found' })
  } catch (error) {
    console.error(error)
    json(res, 500, { error: error instanceof Error ? error.message : 'server error' })
  }
})

server.listen(PORT, '0.0.0.0', () => {
  console.log(`OnlyOffice dev server: http://localhost:${PORT}`)
  console.log(`Callback/upload URLs for Document Server: ${HOST_URL}`)
  console.log(`Files: ${ROOT}`)
})
