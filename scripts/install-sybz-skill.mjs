#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = resolve(__dirname, '..')
const sourceDir = resolve(rootDir, 'skills/sybz-components')
const homeDir = process.env.HOME || process.env.USERPROFILE

if (!homeDir) {
  console.error('Cannot resolve home directory. Set HOME or USERPROFILE first.')
  process.exit(1)
}

const installIfMissing = process.argv.includes('--if-missing')
const explicitTarget = process.argv.slice(2).find((arg) => arg !== '--if-missing' && !arg.startsWith('--'))
const targetRoot = explicitTarget ? resolve(explicitTarget) : resolve(homeDir, '.codex/skills')
const targetDir = resolve(targetRoot, 'sybz-components')

if (!existsSync(sourceDir)) {
  console.error(`Skill source not found: ${sourceDir}`)
  process.exit(1)
}

if (installIfMissing && existsSync(targetDir)) {
  console.log(`Skipped sybz-components skill because it already exists at ${targetDir}`)
  process.exit(0)
}

mkdirSync(targetRoot, { recursive: true })
rmSync(targetDir, { recursive: true, force: true })
cpSync(sourceDir, targetDir, { recursive: true })

console.log(`Installed sybz-components skill to ${targetDir}`)
