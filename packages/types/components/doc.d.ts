import type { DocEmits, DocExposed, DocProps } from '../../components/doc/src/types'
import type { SybzDimensionProps, SybzStyleProps } from '../component-props'

/**
 * {@link https://liulihao88.github.io/sybz-components/components/doc/home.html | 查看文档}
 *
 * s-doc 本地 DOCX 文字编辑组件，保留原文件 OOXML 结构并下载修改后的文档；可通过实例方法生成 Blob、读取文本和替换文字片段。
 *
 * 先提示 sybz 自身属性。
 */
export type SDocComponent = {
  install: (app: import('vue').App) => void
  new <SDoc文档 = 'https://liulihao88.github.io/sybz-components/components/doc/home.html'>(): {
    $props: {
      /** DOCX 文件地址；也可以传入 file */
      src?: string
      /** 本地 DOCX 文件，优先于 src */
      file?: File
      /** 下载文件名，默认使用原文件名 */
      name?: string
      /** 是否允许修改现有文字片段，默认 true */
      editable?: boolean
    } & SybzStyleProps &
      SybzDimensionProps<DocProps>
    download: DocExposed['download']
    getBlob: DocExposed['getBlob']
    getText: DocExposed['getText']
    getParagraphs: DocExposed['getParagraphs']
    setRunText: DocExposed['setRunText']
    openFile: DocExposed['openFile']
    reload: DocExposed['reload']
    $emit: DocEmits
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/doc/home.html | 查看文档}
 */
declare const SDoc: SDocComponent
export default SDoc
