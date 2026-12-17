import type { Component, VNodeChild } from 'vue'
import type { PaginationPropsPublic, TableColumnCtx, TableInstance } from 'element-plus'
import type { SRenderContext, SybzComponentTheme } from './component-props'

export type TableRow = Record<string, any>

export type TableSelectionType = '' | 'single' | 'multiple'

export interface TablePageChangePayload {
  pageNumber: number
  pageSize: number
}

export interface TableScope<Row extends TableRow = TableRow> {
  row: Row
  $index: number
  column?: TableColumnCtx<Row>
  [key: string]: any
}

export type TableCallbackContext<
  Row extends TableRow = TableRow,
  Column = STableColumn<Row>,
  Action = STableButton<Row>,
> = Partial<Row> & {
  row?: Row
  scope?: TableScope<Row>
  column?: Column | TableColumnCtx<Row>
  action?: Action
  value?: any
  index?: number
  event?: Event
}

export type TableContextHandler<TResult = any, Row extends TableRow = TableRow> = (
  context: TableCallbackContext<Row>,
) => TResult

export type TableCellContext<Row extends TableRow = TableRow, Column = STableColumn<Row>> = SRenderContext<
  Row,
  Column | TableColumnCtx<Row>,
  STableButton<Row>
> & {
  row: Row
  scope: TableScope<Row>
  column?: Column | TableColumnCtx<Row>
}

export type TableLegacyHandler<TResult = any> = (...args: any[]) => TResult

export type TableMaybeFn<TResult = any, Row extends TableRow = TableRow> =
  | TResult
  | TableContextHandler<TResult, Row>
  | TableLegacyHandler<TResult>

export type TableRender<Row extends TableRow = TableRow> = (context: TableCellContext<Row>) => VNodeChild

export type TableFilterContext<Row extends TableRow = TableRow> = TableCallbackContext<Row>

export type TableFilter<Row extends TableRow = TableRow> = string | ((context: TableFilterContext<Row>) => any)

export interface STablePageAttrs extends Partial<PaginationPropsPublic> {
  [key: string]: any
}

export interface STableButton<Row extends TableRow = TableRow> extends Record<string, any> {
  prop?: string
  content?: string | number | TableContextHandler<string | number, Row> | TableLegacyHandler<string | number>
  title?: string | number | TableContextHandler<string | number, Row> | TableLegacyHandler<string | number>
  handler?: TableContextHandler<any, Row> | TableLegacyHandler<any>
  isShow?: TableMaybeFn<boolean, Row>
  disabled?: TableMaybeFn<boolean, Row>
  reConfirm?: TableMaybeFn<boolean, Row>
  render?: TableRender<Row>
  useSlot?: boolean | string
  comp?: string | Component
  attrs?: Record<string, any>
  width?: number | string
}

export interface STableColumn<Row extends TableRow = TableRow> extends Record<string, any> {
  label?: string | number
  prop?: string
  property?: string
  type?: string
  className?: string
  labelClassName?: string
  width?: number | string
  /** width 的简写；同时设置时 width 优先 */
  w?: number | string
  minWidth?: number | string
  fixed?: string | boolean
  align?: string
  headerAlign?: string
  /** 单列排序设置优先于表格的 sortable；不设置时继承表格默认值，远程排序可传 custom */
  sortable?: string | boolean
  sortMethod?: TableColumnCtx<Row>['sortMethod']
  sortBy?: TableColumnCtx<Row>['sortBy']
  sortOrders?: TableColumnCtx<Row>['sortOrders']
  resizable?: boolean
  columnKey?: string
  renderHeader?: TableColumnCtx<Row>['renderHeader']
  showOverflowTooltip?: TableColumnCtx<Row>['showOverflowTooltip']
  tooltipFormatter?: TableColumnCtx<Row>['tooltipFormatter']
  formatter?: TableColumnCtx<Row>['formatter']
  selectable?: TableColumnCtx<Row>['selectable']
  reserveSelection?: boolean
  filterMethod?: TableColumnCtx<Row>['filterMethod']
  filteredValue?: TableColumnCtx<Row>['filteredValue']
  filters?: TableColumnCtx<Row>['filters']
  filterPlacement?: string
  filterMultiple?: boolean
  filterClassName?: string
  index?: TableColumnCtx<Row>['index']
  useSlot?: boolean | string
  render?: TableRender<Row>
  filter?: TableFilter<Row>
  handler?: TableContextHandler<any, Row> | TableLegacyHandler<any>
  isShow?: TableMaybeFn<boolean, Row>
  columnEmptyText?: string
  btns?: STableButton<Row>[]
  maxBtns?: number | string
}

export interface STableResolvedColumn<Row extends TableRow = TableRow> extends STableColumn<Row> {
  showOverflowTooltip?: boolean
  btns: STableButton<Row>[]
  baseBtns: STableButton<Row>[]
  hideBtns: STableButton<Row>[]
  maxBtns: number
}

export type TableColumnList<Row extends TableRow = TableRow> = STableColumn<Row>[]

export type TableModelValue<Row extends TableRow = TableRow> =
  | Row[]
  | Row
  | string
  | number
  | boolean
  | null
  | undefined

export interface STableProps<Row extends TableRow = TableRow> {
  data?: Row[]
  columns?: TableColumnList<Row>
  /** 禁用分页和操作栏按钮 */
  disabled?: boolean
  showPage?: boolean
  showIndex?: boolean
  /** 所有列默认是否在内容溢出时截断并显示 tooltip；单列配置优先，默认 true */
  showOverflowTooltip?: boolean
  /** 为有 prop 的数据列默认开启排序；单列 sortable 配置优先，默认 false */
  sortable?: boolean
  size?: '' | 'mini' | 'small' | 'default' | 'large'
  theme?: SybzComponentTheme
  /** 表格高度；百分比 / vh / calc 时撑满父级并把分页固定在底部，其余值透传给 el-table */
  height?: string | number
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
  modelValue?: TableModelValue<Row>
  /** 内置选中模式；multiple 支持点击行切换选中，交互控件优先，并遵守 selectionAttrs.selectable */
  selectionType?: TableSelectionType
  selectionAttrs?: Record<string, any>
}

export type STableEmits<Row extends TableRow = TableRow> = {
  'page-change': [payload: TablePageChangePayload]
  'update:modelValue': [value: TableModelValue<Row>]
}

export interface STableExpose {
  getTableRef: () => TableInstance | null
}

export type { TableColumnCtx, TableInstance }
