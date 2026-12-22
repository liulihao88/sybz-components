import { ElTable } from 'element-plus'
import type {
  STablePageAttrs,
  STableProps,
  TableColumnList,
  TableModelValue,
  TableRow,
  TableSelectionType,
} from '../table'
import type { SybzDimensionProps, SybzThemeProps, SybzStyleProps } from '../component-props'

type ElTableInstance = InstanceType<typeof ElTable>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/table/home.html | 查看文档}
 *
 * s-table 表格组件，移动端默认使用更紧凑的分页；size 支持 mini、small、default、large，默认 default；sortable 可为有 prop 的数据列默认开启排序，columns 中单列 sortable（包括 false 和 custom）优先；列配置支持用 w 简写 width，同时设置时 w 优先；分页每页条数支持下拉及上下按钮快速切换，沿用 pageSizes 候选值和 page-change 事件；selectionType="multiple" 支持点击行切换选中，交互控件优先，并遵守 selectionAttrs.selectable。
 *
 * 先提示 sybz 自身属性，再提示 Element Plus Table；s-table 自有属性包括主题、背景色、border（默认 true）、simple（默认 true；简洁或无边框模式下鼠标移入表头才显示列间线）、disabled（禁用分页和操作按钮）、showOverflowTooltip（所有列的默认值，单列配置优先）、分页、选择和列配置。 的公开属性。
 */
export type STablePublicProps = STableProps & Omit<ElTableInstance['$props'], keyof STableProps>

/**
 * {@link https://liulihao88.github.io/sybz-components/components/table/home.html | 查看文档}
 */
export type STableComponent = {
  install: (app: import('vue').App) => void
  new <STable文档 = 'https://liulihao88.github.io/sybz-components/components/table/home.html'>(): {
    $props: {
      data?: TableRow[]
      columns?: TableColumnList<TableRow>
      /** 禁用分页和操作栏按钮 */
      disabled?: boolean
      showPage?: boolean
      showIndex?: boolean
      /** 所有列默认是否在内容溢出时截断并显示 tooltip；单列配置优先，默认 true */
      showOverflowTooltip?: boolean
      /** 为有 prop 的数据列默认开启排序；单列 sortable 配置优先，默认 false */
      sortable?: boolean
      size?: '' | 'mini' | 'small' | 'default' | 'large'
      /** 表格自身及表体背景色，支持 CSS 颜色值 */
      background?: string
      /** 是否使用简洁表格样式，去除单元格左右边框，默认 true */
      simple?: boolean
      /** 是否显示表格及单元格边框，默认 false；无边框时保留表头列间分隔线以便拖拽 */
      border?: boolean
      /** 每页条数，默认 30；支持下拉及上下按钮快速切换 */
      pageSize?: number
      pageNumber?: number
      /** 每页条数候选值，默认 [10, 30, 50]；上下按钮按此顺序切换 */
      pageSizes?: number[]
      total?: number
      columnEmptyText?: string
      loading?: boolean
      indexAttrs?: Record<string, any>
      asyncUpdate?: boolean
      pageAttrs?: STablePageAttrs
      modelValue?: TableModelValue<TableRow>
      /** 内置选中模式；multiple 支持点击行切换选中，交互控件优先，并遵守 selectionAttrs.selectable */
      selectionType?: TableSelectionType
      selectionAttrs?: Record<string, any>
    } & Omit<
      ElTableInstance['$props'],
      | 'data'
      | 'columns'
      | 'disabled'
      | 'showPage'
      | 'showIndex'
      | 'showOverflowTooltip'
      | 'sortable'
      | 'size'
      | 'theme'
      | 'height'
      | 'background'
      | 'simple'
      | 'border'
      | 'pageSize'
      | 'pageNumber'
      | 'pageSizes'
      | 'total'
      | 'columnEmptyText'
      | 'loading'
      | 'indexAttrs'
      | 'asyncUpdate'
      | 'pageAttrs'
      | 'modelValue'
      | 'selectionType'
      | 'selectionAttrs'
    > &
      SybzStyleProps &
      SybzDimensionProps<STableProps> &
      SybzThemeProps<STableProps>
    $emit: ElTableInstance['$emit']
    $slots: ElTableInstance['$slots'] & {
      empty?: () => any
    } & Record<string, (...args: any[]) => any>
  }
}

/**
 * {@link https://liulihao88.github.io/sybz-components/components/table/home.html | 查看文档}
 */
declare const STable: STableComponent
export default STable
