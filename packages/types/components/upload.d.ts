import { ElUpload } from 'element-plus'
import type { UploadRawFile, UploadRequestOptions, UploadUserFile } from 'element-plus/es/components/upload'
import type {
  SUploadRequestContext,
  SUploadRequest,
  SUploadCancel,
  SUploadValidationReason,
  SUploadSelfProps,
} from '../component-props'
import type { SybzStyleProps } from '../component-props'

type ElUploadInstance = InstanceType<typeof ElUpload>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/upload/home.html | 查看文档}
 *
 * s-upload 上传组件；选中文件后立即拦截空文件、读取失败和常见图片解码失败（手动上传同样生效），请求前等待校验完成，通过 validation-error 返回 integrity 原因；普通文档不保证内容完整性。
 *
 * 先提示 sybz 自身属性，再提示 Element Plus Upload 的公开属性。
 */
export type SUploadPublicProps = SUploadSelfProps &
  Omit<ElUploadInstance['$props'], keyof SUploadSelfProps | 'fileList' | 'httpRequest' | 'beforeUpload'>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/upload/home.html | 查看文档}
 */
export type SUploadComponent = {
  install: (app: import('vue').App) => void
  new <SUpload文档 = 'https://liulihao88.github.io/sybz-components/components/upload/home.html'>(): {
    $props: {
      /** 双向绑定的文件列表 */
      modelValue?: UploadUserFile[]
      /** 单个文件最大字节数，Infinity 表示不限制 */
      maxFileSizeBytes?: number
      /** 自定义上传接口 */
      request?: SUploadRequest
      /** 取消上传时调用，可用于取消业务请求或分片任务 */
      cancel?: SUploadCancel
      /** 校验失败时是否显示消息提示 */
      showValidationMessage?: boolean
      /** 空状态主文案 */
      placeholder?: string
      /** 空状态辅助文案 */
      tip?: string
    } & Omit<
      ElUploadInstance['$props'],
      | 'modelValue'
      | 'maxFileSizeBytes'
      | 'request'
      | 'cancel'
      | 'showValidationMessage'
      | 'placeholder'
      | 'tip'
      | 'fileList'
      | 'httpRequest'
      | 'beforeUpload'
    > &
      SybzStyleProps
    $emit: ElUploadInstance['$emit']
    $slots: ElUploadInstance['$slots'] & Record<string, (...args: any[]) => any>
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/upload/home.html | 查看文档}
 */
declare const SUpload: SUploadComponent
export default SUpload
