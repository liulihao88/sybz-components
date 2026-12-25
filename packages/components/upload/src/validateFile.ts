/** 只对浏览器普遍支持的图片格式做解码；其他格式只检查可读性。 */
const imageExtension = /\.(png|jpe?g|gif|webp|bmp|ico|svg)$/i
const imageMime = /^image\/(png|jpeg|gif|webp|bmp|x-icon|vnd\.microsoft\.icon|svg\+xml)$/i

export async function validateFile(file: Blob, name: string): Promise<string | undefined> {
  if (!file.size) return '文件为空'

  try {
    // 分块检查整个文件，避免一次将大文件读入内存。
    for (let offset = 0; offset < file.size; offset += 1024 * 1024) {
      await file.slice(offset, offset + 1024 * 1024).arrayBuffer()
    }
  } catch {
    return '文件无法读取，请重新选择'
  }

  if (!imageExtension.test(name) && !imageMime.test(file.type)) return

  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    await image.decode()
    if (!image.naturalWidth || !image.naturalHeight) return '图片内容无效或已损坏'
  } catch {
    return '图片无法解码，可能已损坏或包含浏览器不支持的内容'
  } finally {
    URL.revokeObjectURL(url)
  }
}
