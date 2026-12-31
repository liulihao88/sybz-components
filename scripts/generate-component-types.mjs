import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import prettier from 'prettier'
import ts from 'typescript'

const rootDir = process.cwd()
const componentsDir = resolve(rootDir, 'packages/components')
const outputPath = resolve(rootDir, 'packages/components.d.ts')
const componentTypeDir = resolve(rootDir, 'packages/types/components')
const chartComponentsOutputPath = resolve(componentTypeDir, 'company/chart/components.d.ts')
const componentPropsPath = resolve(rootDir, 'packages/types/component-props.d.ts')
// Style Props 的尺寸简写必须与 useStyleProps.ts 及共享类型声明一致。
const styleDimensionPropNames = ['width', 'height', 'minw', 'maxw', 'minh', 'maxh']
const stylePropsSource = readFileSync(resolve(rootDir, 'packages/hooks/useStyleProps.ts'), 'utf-8')
const sharedPropsSource = readFileSync(componentPropsPath, 'utf-8')
for (const name of styleDimensionPropNames) {
  if (!new RegExp(`\\b${name}:`).test(stylePropsSource) || !new RegExp(`\\b${name}\\?:`).test(sharedPropsSource)) {
    throw new Error(`Style Prop ${name} 必须同时存在于实现和共享类型声明中`)
  }
}
const elementPlusIconNamesOutputPath = resolve(rootDir, 'packages/types/element-plus-icon-names.d.ts')
const elementPlusIconComponentsPath = resolve(
  rootDir,
  'node_modules/@element-plus/icons-vue/dist/types/components/index.d.ts',
)
const declarationPrettierOptions = (await prettier.resolveConfig(outputPath)) ?? {}
const checkOnly = process.argv.includes('--check')
const outdatedDeclarationFiles = []
const onlineDocsBaseUrl = 'https://liulihao88.github.io/sybz-components'

const formatDeclaration = (content) =>
  prettier.format(content.endsWith('\n') ? content : `${content}\n`, {
    ...declarationPrettierOptions,
    parser: 'typescript',
  })

const writeDeclarationFile = async (filePath, content) => {
  const formattedContent = await formatDeclaration(content)

  if (checkOnly) {
    if (!existsSync(filePath) || readFileSync(filePath, 'utf-8') !== formattedContent) {
      outdatedDeclarationFiles.push(relative(rootDir, filePath))
    }
    return
  }

  mkdirSync(dirname(filePath), { recursive: true })
  writeFileSync(filePath, formattedContent)
}

const elementPlusIconNames = [
  ...readFileSync(elementPlusIconComponentsPath, 'utf-8').matchAll(/export \{ default as (\w+) \}/g),
].map((match) => match[1])
const elementPlusIconNameSuggestions = [
  ...new Set([
    ...elementPlusIconNames.map((name) =>
      name.replace(/([A-Z])/g, (letter, _matchedLetter, offset) => `${offset === 0 ? '' : '-'}${letter.toLowerCase()}`),
    ),
    ...elementPlusIconNames,
  ]),
]

await writeDeclarationFile(
  elementPlusIconNamesOutputPath,
  [
    '/** Element Plus 提供的图标名称，由 scripts/generate-component-types.mjs 自动生成。 */',
    `export type SElementPlusIconName = ${elementPlusIconNameSuggestions.map((name) => `'${name}'`).join(' | ')}`,
  ].join('\n'),
)

const EXCLUDED_COMPONENT_DIRS = new Set(['common', 'company', 'customMessage', 'utils'])
const CHART_COMPONENT_PATHS = new Set([
  'chart',
  'company/countBar',
  'company/countBarOld',
  'company/objectLine',
  'company/quotaPie',
])
// 默认插件异步注册的重功能组件，需与 packages/index.ts 的 loader 保持一致。
const ASYNC_DEFAULT_COMPONENT_PATHS = new Set(['markdown', 'json', 'doc', 'documentPreview', 'preview'])

const componentHoverProps = (interfaceName, importTypeNames = [interfaceName], extraImportLines = []) => ({
  sourcePath: componentPropsPath,
  interfaceName,
  importTypeNames,
  extraImportLines,
})

const toOnlineDocsUrl = (docsPath) => `${onlineDocsBaseUrl}${docsPath.replace(/\.md$/, '.html')}`

const TYPED_COMPONENT_PROPS = new Map([
  [
    'SBacktop',
    {
      importPath: resolve(rootDir, 'packages/components/backtop/src/types.ts'),
      typeName: 'SBacktopProps',
      tagName: 's-backtop',
      description: 's-backtop 原生回到顶部组件，支持拖动位置、目标容器、显示阈值、滚动时长和 useStyleProps 样式简写。',
      slots: ['default'],
      instanceMembers: ['$emit: SBacktopEmits'],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/backtop/src/types.ts'),
        interfaceName: 'SBacktopProps',
        importTypeNames: ['SBacktopEmits', 'SBacktopProps'],
      },
    },
  ],
  [
    'SOnlyoffice',
    {
      importPath: resolve(rootDir, 'packages/components/onlyoffice/src/types.ts'),
      typeName: 'DocProps',
      tagName: 's-onlyoffice',
      description:
        's-onlyoffice 基于本地 OnlyOffice Document Server 的 Office 编辑组件，默认隐藏插件与 AI 工具，可通过 plugins / ai 属性开启；可通过实例方法下载、生成 Blob、读取文本。',
      instanceMembers: [
        "download: DocExposed['download']",
        "getBlob: DocExposed['getBlob']",
        "getText: DocExposed['getText']",
        "openFile: DocExposed['openFile']",
        "reload: DocExposed['reload']",
        '$emit: DocEmits',
      ],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/onlyoffice/src/types.ts'),
        interfaceName: 'DocProps',
        importTypeNames: ['DocEmits', 'DocExposed', 'DocProps'],
      },
    },
  ],
  [
    'SDocumentPreview',
    {
      importPath: componentPropsPath,
      typeName: 'SDocumentPreviewProps',
      exportedComponentTypeName: 'SDocumentPreviewComponent',
      publicPropsTypeName: 'SDocumentPreviewPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'documentPreview',
      description: '文档预览组件，支持 PDF 原生预览和浏览器端 Word 预览，并提供下载兜底。',
      hoverProps: componentHoverProps('SDocumentPreviewSelfProps', ['SDocumentPreviewSelfProps']),
    },
  ],
  [
    'SPreview',
    {
      importPath: resolve(rootDir, 'packages/components/preview/src/types.ts'),
      typeName: 'PreviewProps',
      tagName: 's-preview',
      description:
        's-preview 文件预览组件，支持 TXT、CSV、TSV、PDF、Word、Excel、PPT，以及基于 s-markdown 的 Markdown 预览；容器内及弹窗中的 Word、Excel、PPT 预览优先尝试只读 OnlyOffice，不可用时自动回退浏览器端预览（PPT 无法在浏览器端预览时显示无法预览提示）；OnlyOffice 插件与 AI 工具默认关闭，可通过 onlyoffice.plugins / onlyoffice.ai 开启；新标签页中的 Word / Excel 使用浏览器端预览，PPT 使用下载兜底；Markdown 弹窗和新标签页默认启用编辑器的仅预览视图，工具栏仍可切换原始代码；弹窗标题栏使用统一图标操作并提供悬停提示；打开新标签页时立即关闭原弹窗，并转发额外属性给 s-dialog。',
      slots: ['default', 'fallback'],
      instanceMembers: ['open: () => void', 'close: () => void'],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/preview/src/types.ts'),
        interfaceName: 'PreviewProps',
        importTypeNames: ['PreviewOnlyofficeConfig', 'PreviewProps', 'PreviewType'],
      },
    },
  ],
  [
    'SPagination',
    {
      importPath: componentPropsPath,
      typeName: 'SPaginationProps',
      exportedComponentTypeName: 'SPaginationComponent',
      tagName: 's-pagination',
      description:
        's-pagination 分页组件，支持主题、页码切换、每页条数选择、单页隐藏、回车跳页、总数展示以及内容超宽时横向滚动；移动端默认隐藏跳页和每页条数选择器，页码按钮数量默认为 5。',
      publicPropsTypeName: 'SPaginationPublicProps',
      useDefaultExportForGlobal: true,
      instanceMembers: [
        '$emit: <Event extends keyof SPaginationEmits>(event: Event, ...args: SPaginationEmits[Event]) => void',
      ],
      hoverProps: componentHoverProps('SPaginationSelfProps', [
        'SPaginationEmits',
        'SPaginationProps',
        'SPaginationSelfProps',
        'SybzComponentSize',
        'SybzComponentTheme',
      ]),
    },
  ],
  [
    'STableSearch',
    {
      importPath: resolve(rootDir, 'packages/components/tableSearch/src/types.ts'),
      typeName: 'STableSearchProps',
      emitsTypeName: 'STableSearchEmits',
      tagName: 's-table-search',
      allowAnySlots: true,
      instanceMembers: [
        '$emit: <Event extends keyof STableSearchEmits>(event: Event, ...args: STableSearchEmits[Event]) => void',
      ],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/tableSearch/src/types.ts'),
        interfaceName: 'STableSearchProps',
        importTypeNames: [
          'STableSearchEmits',
          'STableSearchEvent',
          'STableSearchField',
          'STableSearchModel',
          'STableSearchProps',
          'STableSearchTheme',
        ],
        extraImportLines: ["import type { Component } from 'vue'"],
      },
    },
  ],
  [
    'SBaseHeader',
    {
      typeName: 'Record<string, any>',
      slots: ['default', 'extra'],
    },
  ],
  ['SBuildTime', { importPath: componentPropsPath, typeName: 'SBuildTimeProps' }],
  [
    'SConfigProvider',
    {
      importPath: resolve(rootDir, 'packages/components/configProvider/src/types.ts'),
      typeName: 'SConfigProviderProps',
      exportedComponentTypeName: 'SConfigProviderComponent',
      publicPropsTypeName: 'SConfigProviderPublicProps',
      explicitComponentType: 'configProvider',
      description:
        's-config-provider 为子树提供 Element Plus 配置及 sybz 组件默认值，theme 支持 default / chenghua / shijingshan / sybz / gulou（鼓楼配色预设），支持通过 device 配置设备适配（pc 默认、mobile 强制移动端、auto 按 768px 视口自动判断），并支持在自身容器使用样式简写属性。',
      slots: ['default'],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/configProvider/src/types.ts'),
        interfaceName: 'SConfigProviderSelfProps',
        importTypeNames: ['SConfigProviderSelfProps', 'SConfigProviderProps', 'SConfigProviderComponentDefaults'],
        extraImportLines: ["import type { SybzComponentTheme, SybzDeviceMode } from '../component-props'"],
      },
    },
  ],
  [
    'SCard',
    {
      importPath: componentPropsPath,
      typeName: 'SCardProps',
      description:
        's-card 卡片组件，title、subTitle、append 和 extra 支持直接传入字符串；subTitle 经 s-title 的 SafeHtml 渲染并支持 sub-title 插槽；append 显示在主标题右侧，并支持区块合并、展开收起、阴影、透明背景和主题样式；移动端默认使用更紧凑的内边距。',
      slots: ['default', 'header', 'footer', 'icon', { name: "'sub-title'" }],
      hoverProps: componentHoverProps('SCardProps', [
        'SCardProps',
        'SybzComponentSize',
        'SybzComponentTheme',
        'SybzRecord',
      ]),
    },
  ],
  [
    'SButton',
    {
      importPath: componentPropsPath,
      typeName: 'SButtonProps',
      exportedComponentTypeName: 'SButtonComponent',
      tagName: 's-button',
      description:
        's-button 按钮组件，bg 控制 text 按钮是否常显背景；color 为自定义按钮色，自动计算交互色，支持 ghost、plain、text、link 和禁用态，文字色使用 c；plain、text、link 和自定义 color 优先于主题 variant；time 为首次立即触发的点击节流，loading=false 只隐藏节流 loading；copy 支持悬停复制，icon 支持组件、图标名和 HTTP 图片；常规按钮 mini / small / default / large 高度为 20 / 24 / 32 / 40px，默认 default。',
      publicPropsTypeName: 'SButtonPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'button',
      allowAnySlots: true,
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/button/src/type.ts'),
        interfaceName: 'SButtonSelfProps',
        excludeStylePropKeys: ['bg'],
        excludedInheritedPropKeys: ['dark'],
      },
    },
  ],
  [
    'SCapacityProgress',
    {
      typeName: 'Record<string, any>',
      slots: ['default'],
    },
  ],
  [
    'SScheduleCalendar',
    {
      importPath: resolve(rootDir, 'packages/components/company/scheduleCalendar/src/types.ts'),
      typeName: 'ScheduleCalendarProps',
      emitsTypeName: 'ScheduleCalendarEmits',
      tagName: 's-schedule-calendar',
      slots: ['filters', 'day', 'task', 'scheduleAction', 'empty'],
      instanceMembers: [
        '$emit: <Event extends keyof ScheduleCalendarEmits>(event: Event, ...args: ScheduleCalendarEmits[Event]) => void',
      ],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/company/scheduleCalendar/src/types.ts'),
        interfaceName: 'ScheduleCalendarProps',
        importTypeNames: [
          'ScheduleCalendarDay',
          'ScheduleCalendarEmits',
          'ScheduleCalendarProps',
          'ScheduleCalendarTask',
          'ScheduleCalendarView',
        ],
      },
    },
  ],
  [
    'SChart',
    {
      importPath: componentPropsPath,
      typeName: 'SChartProps',
      slots: ['default', 'empty'],
      hoverProps: componentHoverProps('SChartProps', ['SChartProps', 'SybzRecord']),
    },
  ],
  [
    'SCheckbox',
    {
      importPath: componentPropsPath,
      typeName: 'SCheckboxProps',
      description:
        's-checkbox 多选组件，统一使用全局合并配置；options 与默认插槽均支持全选和反选；每次有效变更只触发一次 update:modelValue 和 change（完整数组）；设置 min 或 max 时 showAll 默认 false（显式值优先），否则默认 true；min/max 由组件统一校验，约束鼠标、键盘、全选及反选操作，触及限制时默认提示最少选/最多选 x 个；左侧 title 复用 s-comp-title 的 label 样式，required 显示必填星号，title 右侧支持说明提示图标；全选和反选只操作可选项，批量选中、清空或反选保留禁用项原值；border 默认 false，普通选项、全选项和默认插槽中的选项支持边框，单项 border 优先，border=true 优先于 variant 并使用普通多选项；支持 gap 单值或 [水平, 垂直] 数组、size="mini|small|default|large" 和 variant="checkbox|button"；选项对象支持 label、value、disabled、slot、icon、iconAttrs。',
      exportedComponentTypeName: 'SCheckboxComponent',
      publicPropsTypeName: 'SCheckboxPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'checkbox',
      emitsMember: '<Event extends keyof SCheckboxEmits>(event: Event, ...args: SCheckboxEmits[Event]) => void',
      allowAnySlots: true,
      hoverProps: componentHoverProps('SCheckboxSelfProps', [
        'SCheckboxEmits',
        'SFieldTipContentAttrs',
        'SCheckboxOptionContext',
        'SCheckboxSelfProps',
        'SFlexGap',
        'SFlexGapValue',
        'SybzComponentTheme',
        'SybzRecord',
      ]),
    },
  ],
  [
    'SClickOutside',
    {
      importPath: componentPropsPath,
      typeName: 'SClickOutsideProps',
      slots: ['default'],
      hoverProps: componentHoverProps('SClickOutsideProps', ['SClickOutsideProps', 'SybzRecord']),
    },
  ],
  [
    'SCompTitle',
    {
      importPath: componentPropsPath,
      typeName: 'SCompTitleProps',
      description:
        's-comp-title 标题，type="input" 为输入框前缀，type="label" 为普通控件标签；required 在标题左侧显示必填星号；默认插槽优先于 title，可放入自定义标题内容。',
      slots: ['default'],
      hoverProps: componentHoverProps('SCompTitleProps', ['SCompTitleProps', 'SybzComponentTheme', 'SybzRecord']),
    },
  ],
  [
    'SDatePicker',
    {
      importPath: componentPropsPath,
      typeName: 'SDatePickerProps',
      exportedComponentTypeName: 'SDatePickerComponent',
      publicPropsTypeName: 'SDatePickerPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'datePicker',
      allowAnySlots: true,
      description:
        's-date-picker 日期选择组件，required 仅在左侧显示必填星号、不触发校验；支持标题、宽高、主题、内置快捷项、右侧说明提示图标，以及通过 futureOnly 限制只能选择当前日期或周期之后的值；移动端未指定宽度时默认 100%。',
      instanceMembers: [
        'validate: (options?: { showMessage?: boolean }) => Promise<boolean>',
        'clearValidate: () => void',
      ],
      hoverProps: componentHoverProps(
        'SDatePickerSelfProps',
        [
          'SDatePickerSelfProps',
          'SFieldErrorMode',
          'SFormRule',
          'SFieldTipContentAttrs',
          'SybzComponentTheme',
          'SybzRecord',
        ],
        ["import type { DatePickerPropsPublic } from 'element-plus/es/components/date-picker/src/props'"],
      ),
    },
  ],
  [
    'SDescriptions',
    {
      importPath: componentPropsPath,
      typeName: 'SDescriptionsProps',
      exportedComponentTypeName: 'SDescriptionsComponent',
      publicPropsTypeName: 'SDescriptionsPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'descriptions',
      allowAnySlots: true,
      description:
        's-descriptions 描述列表，支持每项配置 column、showAll 和 tooltipAttrs，单项 showAll/tooltipAttrs 优先于组件级配置；移动端未指定 column 时默认单列。',
      hoverProps: componentHoverProps(
        'SDescriptionsOwnProps',
        [
          'SDescriptionsItemOption',
          'SDescriptionsOwnProps',
          'SDescriptionsFilterContext',
          'SDescriptionsRenderContext',
          'SybzComponentTheme',
          'SybzRecord',
        ],
        ["import type { VNodeChild } from 'vue'"],
      ),
    },
  ],
  [
    'SDialog',
    {
      importPath: componentPropsPath,
      typeName: 'SDialogProps',
      exportedComponentTypeName: 'SDialogComponent',
      tagName: 's-dialog',
      description:
        's-dialog 弹框组件，headerActions 默认 false，启用后在关闭按钮左侧平铺最小化和全屏按钮，可原位最小化（保留遮罩与正文状态）或切换全屏；支持 Element Plus Dialog/Drawer 属性；title、append、subTitle、extra、footerLeft 统一支持 HTML / 已注册组件标签，dangerouslyUseHTMLString 默认 true，设为 false 显示纯文本，append / sub-title / extra / footerLeft 插槽优先，header 可替换整个标题区；extra 位于标题栏右侧、关闭 / 窗口操作按钮左侧，footerLeft 位于底部左侧并保留默认取消 / 确认按钮；size 支持 mini / small / default / large，控制标题栏、正文和底部间距及按钮尺寸，mini 的底部按钮默认使用 small；关闭时默认销毁内容（destroyOnClose 默认 true）；并支持 append、height、bodyStyle、loading、maximizeHeight 和 headerGradient（主题色渐变标题栏）等扩展属性；移动端顶部间距收紧、面板接近全屏宽并禁用拖拽。',
      publicPropsTypeName: 'SDialogPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'dialog',
      emitsTypeName: 'SDialogEmits',
      emitsMember:
        'ElDialogInstance["$emit"] & ElDrawerInstance["$emit"] & (<Event extends keyof SDialogEmits>(event: Event, ...args: SDialogEmits[Event]) => void)',
      instanceMembers: ['minimize: () => void', 'restore: () => void', 'toggleFullscreen: () => void'],
      slots: [
        'default',
        'header',
        'headerIcon',
        'append',
        'extra',
        { name: "'sub-title'" },
        'footerLeft',
        'footer',
        'target',
      ],
      hoverProps: {
        sourcePath: componentPropsPath,
        interfaceName: 'SDialogSelfProps',
        importTypeNames: [
          'SDialogEmits',
          'SDialogMode',
          'SDialogSelfProps',
          'SDialogSize',
          'SDialogTheme',
          'SDialogVariant',
          'SybzRecord',
        ],
      },
    },
  ],
  [
    'SDrawer',
    {
      importPath: componentPropsPath,
      typeName: 'SDrawerProps',
      description: 's-drawer 抽屉组件，移动端未指定 size 时默认占满屏幕宽度。',
      exportedComponentTypeName: 'SDrawerComponent',
      publicPropsTypeName: 'SDrawerPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'drawer',
      slots: ['default', 'header', 'footer'],
      hoverProps: componentHoverProps('SDrawerSelfProps', ['SDrawerSelfProps', 'SybzRecord']),
    },
  ],
  [
    'SEmpty',
    {
      importPath: componentPropsPath,
      typeName: 'SEmptyProps',
      exportedComponentTypeName: 'SEmptyComponent',
      publicPropsTypeName: 'SEmptyPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'empty',
      description: 's-empty 空状态组件，subTitle 使用 SafeHtml 渲染，sub-title 插槽优先。',
      slots: ['default', 'image', 'title', { name: "'sub-title'" }],
      hoverProps: componentHoverProps('SEmptySelfProps', ['SEmptySelfProps', 'SybzComponentTheme', 'SybzRecord']),
    },
  ],
  [
    'SFlex',
    {
      importPath: componentPropsPath,
      typeName: 'SFlexProps',
      description:
        '支持所有 align / justify / alignContent 取值的布尔简写（ac、jsb、acc 等），完整属性优先；s-flex 弹性布局组件，支持方向及 column 垂直排列简写、换行、多行对齐、gap 单值或 [水平, 垂直] 数组、inline-flex 及容器伸缩和尺寸。',
      slots: ['default'],
      hoverProps: componentHoverProps(
        'SFlexProps',
        ['SFlexAlign', 'SFlexAlignContent', 'SFlexDirection', 'SFlexGap', 'SFlexGapValue', 'SFlexJustify', 'SFlexWrap'],
        ["import type { Component } from 'vue'"],
      ),
    },
  ],
  [
    'SScroll',
    {
      importPath: resolve(rootDir, 'packages/components/scroll/src/types.ts'),
      typeName: 'SScrollProps',
      description:
        's-scroll 自定义滚动区域，支持滚动条策略、方向、位置、初始坐标、边界事件及自动高度；scrollbarSize 为 0 时隐藏滚动条。',
      slots: ['default'],
      instanceMembers: [
        'viewport: HTMLElement | undefined',
        'scrollTo: (options: ScrollToOptions) => void',
        '$emit: SScrollEmits',
      ],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/scroll/src/types.ts'),
        interfaceName: 'SScrollProps',
        importTypeNames: [
          'SScrollAxis',
          'SScrollEmits',
          'SScrollOffset',
          'SScrollPosition',
          'SScrollProps',
          'SScrollType',
        ],
      },
    },
  ],
  [
    'SForm',
    {
      importPath: componentPropsPath,
      typeName: 'SFormProps',
      exportedComponentTypeName: 'SFormComponent',
      publicPropsTypeName: 'SFormPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'form',
      description:
        's-form 表单组件，支持 schema 字段编排、最后一个字段 grow 填充剩余高度、字段控件 slots 配置、动态配置、标签主副文本、字段标签 tooltip 提示（dangerouslyUseHTMLString 默认 true）、可选的 tooltip 文本复制（copy 默认 false），tooltip 可与 labelRender 或标签插槽同时使用；移动端强制单列并默认顶部标签。',
      allowAnySlots: true,
      hoverProps: componentHoverProps('SFormProps', [
        'SFormContext',
        'SFormDynamic',
        'SFormFieldItem',
        'SFormFieldList',
        'SFormProps',
        'SFormRender',
        'SFormTitleItem',
        'SybzRecord',
      ]),
    },
  ],
  ['SFunctionSourceCode', { importPath: componentPropsPath, typeName: 'SFunctionSourceCodeProps' }],
  [
    'SFieldGroup',
    {
      importPath: componentPropsPath,
      typeName: 'SFieldGroupProps',
      exportedComponentTypeName: 'SFieldGroupComponent',
      description:
        's-field-group 字段分组组件，把独立使用的 s-input / s-select 等字段控件包在一起，用组件的 ref 一次校验、清除组内所有字段；字段注册到最近的 s-field-group，支持嵌套汇总。',
      slots: ['default'],
      instanceMembers: [
        'validate: (options?: { message?: string; detail?: boolean; showMessage?: boolean }) => Promise<Record<string, any>>',
        'clearValidate: () => void',
      ],
      hoverProps: componentHoverProps('SFieldGroupProps', ['SFieldGroupProps']),
    },
  ],
  [
    'SJson',
    {
      importPath: resolve(rootDir, 'packages/components/json/src/types.ts'),
      typeName: 'JsonProps',
      exportedComponentTypeName: 'SJsonComponent',
      tagName: 's-json',
      description:
        's-json JSON 编辑组件，默认 v-model 与 v-model:data 均使用 JsonData，支持 processWidth 宽高、disabled 禁用、键名和值编辑、语法高亮、中文校验提示、格式化、压缩和复制。',
      publicPropsTypeName: 'SJsonPublicProps',
      useDefaultExportForGlobal: true,
      allowAnySlots: true,
      instanceMembers: [
        '$emit: <Event extends keyof JsonEmits>(event: Event, ...args: JsonEmits[Event]) => void',
        "format: JsonExposed['format']",
        "compact: JsonExposed['compact']",
        "copy: JsonExposed['copy']",
        "focus: JsonExposed['focus']",
        "getText: JsonExposed['getText']",
        "getData: JsonExposed['getData']",
      ],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/json/src/types.ts'),
        interfaceName: 'JsonProps',
        importTypeNames: ['JsonData', 'JsonEmits', 'JsonExposed', 'JsonProps', 'JsonTheme'],
        extraImportLines: ["import type { CSSProperties } from 'vue'"],
      },
    },
  ],
  [
    'SMarkdown',
    {
      importPath: componentPropsPath,
      typeName: 'SMarkdownProps',
      exportedComponentTypeName: 'SMarkdownComponent',
      tagName: 's-markdown',
      description:
        's-markdown Markdown 与纯 HTML 编辑、实时预览组件，支持 v-model、宽高设置、安全过滤、图片全屏预览、缩放、旋转、多图切换和下载。',
      publicPropsTypeName: 'SMarkdownPublicProps',
      useDefaultExportForGlobal: true,
      propsImportPath: resolve(rootDir, 'packages/components/markdown/src/types.ts'),
      explicitComponentType: 'markdown',
      allowAnySlots: true,
      emitsMember: '<Event extends keyof MarkdownEmits>(event: Event, ...args: MarkdownEmits[Event]) => void',
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/markdown/src/types.ts'),
        interfaceName: 'MarkdownProps',
        importTypeNames: ['MarkdownEmits', 'MarkdownExposed', 'MarkdownProps'],
      },
      instanceMembers: [
        "render: MarkdownExposed['render']",
        "renderedHtml: MarkdownExposed['renderedHtml']",
        "headings: MarkdownExposed['headings']",
        "state: MarkdownExposed['state']",
        "on: MarkdownExposed['on']",
        "togglePageFullscreen: MarkdownExposed['togglePageFullscreen']",
        "toggleFullscreen: MarkdownExposed['toggleFullscreen']",
        "togglePreview: MarkdownExposed['togglePreview']",
        "togglePreviewOnly: MarkdownExposed['togglePreviewOnly']",
        "toggleHtmlPreview: MarkdownExposed['toggleHtmlPreview']",
        "toggleCatalog: MarkdownExposed['toggleCatalog']",
        "triggerSave: MarkdownExposed['triggerSave']",
        "insert: MarkdownExposed['insert']",
        "focus: MarkdownExposed['focus']",
        "rerender: MarkdownExposed['rerender']",
        "getSelectedText: MarkdownExposed['getSelectedText']",
        "resetHistory: MarkdownExposed['resetHistory']",
        "domEventHandlers: MarkdownExposed['domEventHandlers']",
        "execCommand: MarkdownExposed['execCommand']",
        "getEditorView: MarkdownExposed['getEditorView']",
      ],
    },
  ],
  [
    'SIcon',
    {
      importPath: componentPropsPath,
      typeName: 'SIconProps',
      description:
        'color 支持语义色与 CSS 颜色；spin 支持布尔值、每圈毫秒数或旋转配置对象；Iconify 图标查询：https://icon-sets.iconify.design/；s-icon 图标组件，支持 Element Plus、Iconify、CSS class、SVG、在线图片和 Vue 图标组件等图标来源；href 和 target 控制链接跳转，link 控制鼠标移入配色；attrs 透传给当前图标节点，tooltipAttrs 及普通未声明属性透传给 tooltip；width / height 控制容器宽高，仅设置一边时保持正方形；背景圆角使用通用 br 属性；preview 点击预览图片或 SVG 图标。',
      // 模板悬浮会展开构造签名而省略 JSDoc，把查询地址直接放进签名。
      hoverConstructorTypeParameters: "<Iconify图标查询 = 'https://icon-sets.iconify.design/'>",
      slots: ['default'],
      // SIconProps 只包含组件自身属性；圆角由通用 SybzStyleProps.br 生成。
      hoverProps: componentHoverProps('SIconProps', [
        'SIconSpin',
        'SIconValue',
        'SIconProps',
        'SIconCursor',
        'SIconSource',
        'SIconType',
        'SIconVariant',
        'SybzComponentTheme',
        'SybzRecord',
      ]),
    },
  ],
  [
    'SImage',
    {
      importPath: componentPropsPath,
      typeName: 'SImageProps',
      exportedComponentTypeName: 'SImageComponent',
      publicPropsTypeName: 'SImagePublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'image',
      description:
        's-image 图片组件，完整兼容 Element Plus Image，并支持宽高、公共基础路径、源码资源解析、预览下载和自定义下载文件名。',
      allowAnySlots: true,
      instanceMembers: ['showPreview: () => void'],
      hoverProps: componentHoverProps('SImageSelfProps', ['SImageProps', 'SImageSelfProps', 'SImageSrcResolver']),
    },
  ],
  [
    'SInput',
    {
      importPath: componentPropsPath,
      typeName: 'SInputProps',
      exportedComponentTypeName: 'SInputComponent',
      publicPropsTypeName: 'SInputPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'input',
      description:
        's-input 输入框组件，移动端未指定宽度时默认 100%；设置 maxlength 后默认显示已输入字数 / 最大字数，showWordLimit 可显式关闭统计；prepend / prefix / suffix / append 支持字符串或数字属性简写及同名插槽，插槽优先，prepend 优先于 title；inputAttrs 可配置内部输入组件的属性、事件和样式，同名配置优先于外层；inputAttrs.width 仅控制中间输入区宽度，不包含 title、prepend 和 append；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；required 仅在左侧显示必填星号、不触发校验；宽高由通用样式属性 width / w / height / h 控制；支持上边框嵌入标题、一键清空、溢出提示、自动补全、输入防抖事件、快捷搜索按钮、quickOptions 快速填充和右侧说明提示图标；v-model 始终立即更新，debounce 控制 debounced-input 事件的延迟，true 为 500ms，开启 search 后清空默认触发空值搜索，@clear 可覆盖；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。',
      slots: ['default', 'prepend', 'prefix', 'suffix', 'append'],
      emitsMember:
        "ElInputInstance['$emit'] & (<Event extends keyof SInputEmits>(event: Event, ...args: SInputEmits[Event]) => void)",
      instanceMembers: [
        'validate: (options?: { showMessage?: boolean }) => Promise<boolean>',
        'clearValidate: () => void',
      ],
      hoverProps: componentHoverProps('SInputSelfProps', [
        'SFieldErrorMode',
        'SFormRule',
        'SFieldTipContentAttrs',
        'SInputAttrs',
        'SInputEmits',
        'SInputSelfProps',
        'SQuickFillValue',
        'SybzComponentSize',
        'SybzComponentTheme',
        'SybzRecord',
      ]),
    },
  ],
  [
    'SInputTags',
    {
      importPath: componentPropsPath,
      typeName: 'SInputTagsProps',
      description:
        's-input-tags 标签输入组件，按可配置的 splitRegExp 把输入或粘贴的文本（中英文逗号、顿号、分号、空白等）切分成多个标签，支持单个标签正则校验、去重、max/maxCount 数量限制、禁用、一键清空、tag 插槽，并可通过 tagAttrs 透传 s-tag 属性；singleLine 默认 true 时单行左右滚动，设为 false 时自动换行、高度随标签数量变化。',
      slots: ['tag'],
      instanceMembers: [
        '$emit: SInputTagsEmits',
        '$getValue: () => SInputTagsValue[]',
        'clearAll: () => void',
        'focus: () => void',
      ],
      hoverProps: componentHoverProps('SInputTagsProps', [
        'SInputTagsEmits',
        'SInputTagsProps',
        'SInputTagsValue',
        'SybzRecord',
      ]),
    },
  ],
  [
    'SInputNumber',
    {
      importPath: componentPropsPath,
      typeName: 'SInputNumberProps',
      exportedComponentTypeName: 'SInputNumberComponent',
      publicPropsTypeName: 'SInputNumberPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'inputNumber',
      allowAnySlots: true,
      description:
        's-input-number 数字输入框组件，移动端未指定宽度时默认 100%；inputWidth 单独控制输入区宽度；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；支持上边框嵌入标题、右侧说明提示图标、quickOptions 快速填充值；同时设置 min 和 max 时默认启用 loop，显式传入 loop 优先；右侧增减按钮长按 300ms 后按 50ms 间隔连续步进；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。',
      emitsMember:
        "ElInputNumberInstance['$emit'] & (<Event extends keyof SInputNumberEmits>(event: Event, ...args: SInputNumberEmits[Event]) => void)",
      instanceMembers: [
        'validate: (options?: { showMessage?: boolean }) => Promise<boolean>',
        'clearValidate: () => void',
      ],
      hoverProps: componentHoverProps('SInputNumberSelfProps', [
        'SFieldErrorMode',
        'SFieldTipContentAttrs',
        'SFormRule',
        'SInputNumberEmits',
        'SInputNumberSelfProps',
        'SQuickFillValue',
        'SybzComponentSize',
        'SybzComponentTheme',
        'SybzRecord',
      ]),
    },
  ],
  [
    'SItem',
    {
      importPath: componentPropsPath,
      typeName: 'SItemProps',
      description:
        '信息项，subTitle 使用 SafeHtml 渲染，sub-title 插槽优先；标题与副标题默认显示 1 行，可通过 titleAttrs/subTitleAttrs 配置行数及 Tooltip 属性。',
      slots: ['prefix', 'img', 'title', 'subTitle', { name: "'sub-title'" }, 'extra', 'actions', 'default'],
      hoverProps: componentHoverProps('SItemProps', [
        'SCommonProps',
        'SItemAlign',
        'SItemExtraPlacement',
        'SItemProps',
        'SItemStyleKey',
        'SItemStyles',
        'SItemTooltipAttrs',
        'SybzComponentSize',
        'SybzComponentTheme',
        'SybzRecord',
      ]),
    },
  ],
  [
    'SWrapper',
    {
      importPath: resolve(rootDir, 'packages/types/component-props.d.ts'),
      typeName: 'SWrapperProps',
      description:
        's-wrapper 布局容器，column 设置每行列数；width 和 height 支持数字、px、百分比等，默认不设置宽高；百分比高度需要父容器具有明确高度。',
      slots: ['default'],
      hoverProps: componentHoverProps('SWrapperProps'),
    },
  ],
  [
    'SPopconfirm',
    {
      importPath: componentPropsPath,
      typeName: 'SPopconfirmProps',
      exportedComponentTypeName: 'SPopconfirmComponent',
      publicPropsTypeName: 'SPopconfirmPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'popover',
      description:
        's-popconfirm 确认弹层，minw 设置弹层最小宽度；固定高度或内容过长时正文滚动，footer 固定在弹层底部；title 和 content 默认解析白名单 HTML（dangerouslyUseHTMLString 默认 true）；设为 false 时按纯文本渲染。',
      slots: ['default', 'title', 'content', 'footer', 'target'],
      hoverProps: componentHoverProps('SPopoverConfirmSelfProps', [
        'SDialogVariant',
        'SPopconfirmButtonType',
        'SPopoverConfirmSelfProps',
        'SybzComponentTheme',
      ]),
    },
  ],
  [
    'SProgress',
    {
      importPath: componentPropsPath,
      typeName: 'SProgressProps',
      exportedComponentTypeName: 'SProgressComponent',
      publicPropsTypeName: 'SProgressPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'progress',
      slots: ['default'],
      hoverProps: componentHoverProps('SProgressSelfProps'),
    },
  ],
  [
    'SUpload',
    {
      importPath: componentPropsPath,
      typeName: 'SUploadProps',
      exportedComponentTypeName: 'SUploadComponent',
      publicPropsTypeName: 'SUploadPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'upload',
      description:
        's-upload 上传组件；选中文件后立即拦截空文件、读取失败和常见图片解码失败（手动上传同样生效），请求前等待校验完成，通过 validation-error 返回 integrity 原因；普通文档不保证内容完整性。',
      allowAnySlots: true,
      hoverProps: componentHoverProps(
        'SUploadSelfProps',
        ['SUploadRequestContext', 'SUploadRequest', 'SUploadCancel', 'SUploadValidationReason', 'SUploadSelfProps'],
        [
          "import type { UploadRawFile, UploadRequestOptions, UploadUserFile } from 'element-plus/es/components/upload'",
        ],
      ),
    },
  ],
  [
    'SRadio',
    {
      importPath: componentPropsPath,
      typeName: 'SRadioProps',
      description:
        'clearable 开启后再次点击已选项按 valueOnClear 清空，支持值或函数，默认 undefined；s-radio 单选组件，itemAttrs 统一设置每项属性、class 和 style，支持全局 radio.itemAttrs，单项配置优先；左侧 title 复用 s-comp-title 的 label 样式，默认解析白名单 HTML 和组件标签，dangerouslyUseHTMLString=false 时显示纯文本；required 显示必填星号，title 右侧支持说明提示图标；border=true 优先于 variant 并使用普通带边框单选项；普通 radio 的 gap 默认 16px，支持单值或 [水平, 垂直] 数组；button 忽略 gap、保持连续单行，超出时横向滚动；size 支持 mini 紧凑尺寸；选项对象支持 icon、iconAttrs。',
      exportedComponentTypeName: 'SRadioComponent',
      publicPropsTypeName: 'SRadioPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'radio',
      allowAnySlots: true,
      hoverProps: componentHoverProps('SRadioSelfProps', [
        'SFieldTipContentAttrs',
        'SRadioItem',
        'SRadioOption',
        'SRadioOptionContext',
        'SRadioSelfProps',
        'SFlexGapValue',
        'SybzComponentTheme',
        'SybzRecord',
      ]),
    },
  ],
  [
    'SRow',
    {
      importPath: componentPropsPath,
      typeName: 'SRowProps',
      exportedComponentTypeName: 'SRowComponent',
      publicPropsTypeName: 'SRowPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'row',
      slots: ['default'],
      hoverProps: componentHoverProps(
        'SRowSelfProps',
        ['SRowSelfProps', 'SybzRecord'],
        ["import type { RowPropsPublic } from 'element-plus/es/components/row'"],
      ),
    },
  ],
  [
    'SSelect',
    {
      importPath: componentPropsPath,
      typeName: 'SSelectProps',
      exportedComponentTypeName: 'SSelectComponent',
      publicPropsTypeName: 'SSelectPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'select',
      allowAnySlots: true,
      emitsMember:
        "ElSelectInstance['$emit'] & (<Event extends keyof SSelectEmits>(event: Event, ...args: SSelectEmits[Event]) => void)",
      description:
        's-select 下拉选择组件，移动端未指定宽度时默认 100%，上下快速切换按钮 showQuick 默认关闭；inputWidth 单独控制输入区宽度；quickFill.itemAttrs 可全局配置快捷项，局部 quickAttrs.itemAttrs 优先；quickOptions 默认可再次点击取消（quickAttrs.clearable 可关闭），清空值默认 undefined；required 仅在左侧显示必填星号、不触发校验；loading 仅接受 boolean，显示选择框旋转图标和下拉层加载提示，并禁用右侧快速选择按钮，默认 false；trigger 支持 click / hover / focus，hover 时鼠标移入展开、移出收起，focus 时聚焦展开；支持上边框嵌入标题；全局 select 配置中的 Element Plus 属性自动透传给内部选择器，局部属性优先；空选项时占位文案默认为“暂无数据”，支持 emptyPlaceholder 自定义；height 支持数字、px 和百分比，百分比需要父容器具有可计算的高度；支持 options 配置和默认插槽直接传入 el-option，两种模式均支持快速切换，按钮仅由 showQuick 控制，空选项时仍显示；options 模式额外支持全选、反选和完整选项上下文，点击全选栏中除反选按钮外的任意位置可切换全选状态；支持 quickOptions 快速填充（多选时暂不显示）和右侧说明提示图标；quickOptions 对象项支持 icon、iconAttrs，并支持长按连续触发，禁用方向键切换，不显示键盘焦点框。',
      instanceMembers: [
        'validate: (options?: { showMessage?: boolean }) => Promise<boolean>',
        'clearValidate: () => void',
      ],
      hoverProps: componentHoverProps('SSelectSelfProps', [
        'SFieldErrorMode',
        'SFieldTipContentAttrs',
        'SFormRule',
        'SQuickFillValue',
        'SSelectChangeContext',
        'SSelectEmits',
        'SSelectOptionContext',
        'SSelectSelfProps',
        'SybzComponentSize',
        'SybzComponentTheme',
        'SybzRecord',
      ]),
    },
  ],
  [
    'SSplitPane',
    {
      importPath: componentPropsPath,
      typeName: 'SSplitPaneProps',
      slots: ['paneL', 'left', 'paneR', 'extra'],
      hoverProps: componentHoverProps('SSplitPaneProps', ['SplitPaneDirection', 'SplitPaneSetting', 'SSplitPaneProps']),
    },
  ],
  [
    'SSvg',
    {
      importPath: componentPropsPath,
      typeName: 'SSvgProps',
      hoverProps: componentHoverProps('SSvgProps', ['SSvgProps', 'SybzRecord']),
    },
  ],
  [
    'SSwitch',
    {
      importPath: componentPropsPath,
      typeName: 'SSwitchProps',
      exportedComponentTypeName: 'SSwitchComponent',
      publicPropsTypeName: 'SSwitchPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'switch',
      description: 's-switch 开关组件，title 使用 s-comp-title 的 label 样式显示左侧标题，required 显示必填星号。',
      hoverProps: componentHoverProps('SSwitchSelfProps', ['SSwitchSelfProps', 'SybzComponentTheme', 'SybzRecord']),
    },
  ],
  [
    'STable',
    {
      importPath: resolve(rootDir, 'packages/types/table.d.ts'),
      typeName: 'STableProps',
      exportedComponentTypeName: 'STableComponent',
      publicPropsTypeName: 'STablePublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'table',
      description:
        's-table 表格组件，移动端默认使用更紧凑的分页；size 支持 mini、small、default、large，默认 default；sortable 可为有 prop 的数据列默认开启排序，columns 中单列 sortable（包括 false 和 custom）优先；列配置支持用 w 简写 width，同时设置时 w 优先；分页每页条数支持下拉及上下按钮快速切换，沿用 pageSizes 候选值和 page-change 事件；selectionType="multiple" 支持点击行切换选中，交互控件优先，并遵守 selectionAttrs.selectable。',
      allowAnySlots: true,
      slots: ['empty'],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/types/table.d.ts'),
        interfaceName: 'STableProps',
        importTypeNames: [
          'STablePageAttrs',
          'STableProps',
          'TableColumnList',
          'TableModelValue',
          'TableRow',
          'TableSelectionType',
        ],
      },
    },
  ],
  [
    'SMenu',
    {
      importPath: resolve(rootDir, 'packages/components/menu/src/types.ts'),
      typeName: 'SMenuProps',
      description:
        's-menu 递归菜单组件，移动端未指定宽度时默认 100%，且不使用悬停展开；支持路由、图标、分组、默认展开、collapsible 控制是否允许收起、expandOnHover 控制收起后鼠标移入是否临时悬浮展开（展开宽度不挤占布局），header/footer 头尾配置及 header 内的 append 插槽（支持响应式对象、handler 点击回调、class/style 和折叠悬浮文案），默认插槽可在菜单列表下方放项目、最近记录等自定义内容，以及由 variant 控制的明暗外观和由 theme 控制的强调色（light 始终为白色背景）。size 支持 small / default / large 预设或配置对象，可统一设置字号、宽高、行高、内边距、图标和列表内边距；autoHeight 从顶部排列菜单，仅空间不足时压缩菜单项尺寸。',
      slots: ['default', 'header', 'append', 'footer'],
      instanceMembers: ["$emit: (event: 'update:modelValue' | 'update:collapse' | 'select', ...args: any[]) => void"],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/menu/src/types.ts'),
        interfaceName: 'SMenuSelfProps',
        extraImportLines: ["import type { SybzComponentSize, SybzComponentTheme } from '../component-props'"],
        importTypeNames: [
          'SMenuFieldNames',
          'SMenuFooterConfig',
          'SMenuHeaderConfig',
          'SMenuIcon',
          'SMenuItem',
          'SMenuItemDetail',
          'SMenuProps',
          'SMenuSelfProps',
          'SMenuSizeConfig',
        ],
      },
    },
  ],
  [
    'STabs',
    {
      importPath: componentPropsPath,
      typeName: 'STabsProps',
      exportedComponentTypeName: 'STabsComponent',
      publicPropsTypeName: 'STabsPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'tabs',
      allowAnySlots: true,
      slots: ['extra'],
      description:
        's-tabs 标签页组件，移动端默认尺寸更紧凑；modelValue 支持 string / number / boolean / null / undefined，并支持 capsule、capsule-theme 类型、主题、mini/small/default/large 尺寸、width/height 及其 w/h 缩写、headerMargin，以及头部右侧的 extra 属性和插槽。',
      hoverProps: componentHoverProps(
        'STabsSelfProps',
        ['STabsSelfProps', 'SybzRecord'],
        ["import type { TabsPropsPublic } from 'element-plus/es/components/tabs'"],
      ),
    },
  ],
  [
    'STag',
    {
      importPath: componentPropsPath,
      typeName: 'STagProps',
      exportedComponentTypeName: 'STagComponent',
      publicPropsTypeName: 'STagPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'tag',
      slots: ['default'],
      description:
        's-tag 标签组件，支持状态映射、主题和 mini / small / default / large 尺寸，mini 高度为 16px；文本溢出时自动省略并显示完整提示；tooltipAttrs 可透传并覆盖内部 s-tooltip 属性。',
      hoverProps: componentHoverProps(
        'STagSelfProps',
        ['SCommonProps', 'STagSelfProps', 'STooltipProps', 'SybzComponentSize', 'SybzComponentTheme', 'SybzRecord'],
        ["import type { TagPropsPublic } from 'element-plus/es/components/tag'"],
      ),
    },
  ],
  [
    'SText',
    {
      importPath: resolve(rootDir, 'packages/components/text/src/types.ts'),
      typeName: 'STextProps',
      tagName: 's-text',
      description:
        's-text 文字组件，copy 支持悬停复制，支持语义色、常用颜色、文字渐变、行数省略、根元素，以及 mark 高亮（主题浅主色底、默认继承文字色，bg 可覆盖背景）、loading 等待流光和 code 代码片段；disabled 禁止点击，loading 高光从左到右斜向扫过，link 使用链接文字样式，默认均为 false。dangerouslyUseHTMLString 默认 true，可解析插槽字符串中的白名单 HTML 和已全局注册的组件标签。可通过 fs/fw/td 等样式简写设置排版；span 等行内标签在使用纵向间距或宽高简写时会自动切换为 inline-block 显示。',
      slots: ['default'],
      hoverProps: {
        sourcePath: resolve(rootDir, 'packages/components/text/src/types.ts'),
        interfaceName: 'STextProps',
        importTypeNames: ['STextProps', 'STextType'],
        extraImportLines: [
          "import type { Component } from 'vue'",
          "import type { SybzComponentTheme } from '../component-props'",
          "import type { SybzTextColor } from '../../hooks/useStyleProps'",
        ],
      },
    },
  ],
  [
    'STest',
    {
      importPath: componentPropsPath,
      typeName: 'STestProps',
      hoverProps: componentHoverProps('STestProps'),
    },
  ],
  [
    'STitle',
    {
      importPath: componentPropsPath,
      typeName: 'STitleProps',
      description:
        's-title 标题组件，title、append 和 subTitle 默认解析白名单 HTML（dangerouslyUseHTMLString 默认 true），支持任意已全局注册的组件标签（如 s-text、s-tag、s-button、el-button）和白名单 HTML（如 code、mark）；设为 false 时按纯文本渲染。支持通过 fs 设置标题字号和左侧竖线高度，icon 属性或插槽设置图标；标题可显示纯文本 tooltip，右侧支持说明提示图标。',
      slots: ['default', 'title', 'icon', 'append', { name: "'sub-title'" }, 'extra'],
      hoverProps: componentHoverProps('STitleProps', [
        'SFieldTipContentAttrs',
        'SIconValue',
        'SIconProps',
        'SybzComponentTheme',
        'SybzComponentSize',
        'SybzRecord',
      ]),
    },
  ],
  [
    'STooltip',
    {
      importPath: componentPropsPath,
      typeName: 'STooltipProps',
      exportedComponentTypeName: 'STooltipComponent',
      description:
        's-tooltip 文字提示组件，移动端未显式指定 trigger 时默认点击触发；支持文本溢出提示与多行省略；class/style 应用在外层，设置外层样式时按内部内容的可见范围定位，排除外层 margin/padding。',
      publicPropsTypeName: 'STooltipPublicProps',
      useDefaultExportForGlobal: true,
      explicitComponentType: 'tooltip',
      slots: ['default', 'trigger', 'content'],
      hoverProps: componentHoverProps('STooltipSelfProps'),
    },
  ],
  [
    'SWarning',
    {
      importPath: componentPropsPath,
      typeName: 'SWarningProps',
      description:
        's-warning 提示组件，间距使用通用 ml 等样式属性；type 支持 primary、success、info、simple、warning、danger，默认和未知值回退 primary（不支持 error），icon 可直接指定图标；iconAttrs.color 优先于 type；size 支持 mini、small、default、large；title、extra、content 默认解析白名单 HTML 和已注册组件标签，dangerouslyUseHTMLString 设为 false 时显示纯文本；extra 在标题右侧显示，也可使用 extra 插槽；正文优先使用 content 插槽，其次默认插槽，最后 content 属性（默认空字符串）；尺寸统一使用 useStyleProps 的 w/width、h/height，指定高度后内容垂直居中。',
      slots: ['default', 'title', 'extra', 'content', 'icon'],
      hoverProps: componentHoverProps('SWarningProps', [
        'SIconProps',
        'SIconValue',
        'SIconSpin',
        'SIconCursor',
        'SIconSource',
        'SIconType',
        'SIconVariant',
        'SWarningProps',
        'SWarningSize',
        'SWarningType',
        'SybzComponentTheme',
        'SybzRecord',
      ]),
    },
  ],
])

// 声明了尺寸属性的组件同步公开 w/h；生成时检查对应属性接口，避免实现与 .d.ts 脱节。
const SIZE_ALIAS_COMPONENTS = new Map([
  ['SButton', 'wh'],
  ['SCard', 'h'],
  ['SChart', 'wh'],
  ['SDatePicker', 'wh'],
  ['SDescriptions', 'w'],
  ['SDialog', 'wh'],
  ['SDocumentPreview', 'wh'],
  ['SPreview', 'wh'],
  ['SEmpty', 'wh'],
  ['SIcon', 'wh'],
  ['SImage', 'wh'],
  ['SInputNumber', 'wh'],
  ['SItem', 'wh'],
  ['SJson', 'wh'],
  ['SMarkdown', 'wh'],
  ['SMenu', 'wh'],
  ['SPopconfirm', 'wh'],
  ['SSelect', 'wh'],
  ['SScroll', 'wh'],
  ['SSwitch', 'w'],
  ['STabs', 'wh'],
  ['STag', 'wh'],
  ['STitle', 'wh'],
  ['STooltip', 'w'],
  ['SWrapper', 'wh'],
])

const toPosixPath = (value) => value.replaceAll('\\', '/')

const toPascalCase = (value) =>
  value.replace(/(^|[-_/])([a-zA-Z0-9])/g, (_match, _prefix, char) => char.toUpperCase()).replace(/[^a-zA-Z0-9]/g, '')

const toKebabCase = (value) =>
  value
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[_/]+/g, '-')
    .replace(/-+/g, '-')
    .toLowerCase()

const getDocsPathFromWrapperPath = (wrapperPath) => `/${wrapperPath.replace('./types/', '')}/home.md`

const getDocsUrlFromWrapperPath = (wrapperPath) => {
  const docsPath = getDocsPathFromWrapperPath(wrapperPath)
  const docsFilePath = resolve(rootDir, 'docs', docsPath.slice(1))

  return existsSync(docsFilePath) ? toOnlineDocsUrl(docsPath) : ''
}

const getComponentDocCommentLines = ({ docsUrl, description, details = [] }) => {
  if (!docsUrl && !description && !details.length) return []

  const lines = ['/**']
  if (docsUrl) {
    lines.push(` * {@link ${docsUrl} | 查看文档}`)
  }
  if (description) {
    if (docsUrl) lines.push(' *')
    lines.push(` * ${description}`)
  }
  if (details.length) {
    if (docsUrl || description) lines.push(' *')
    details.forEach((detail) => lines.push(` * ${detail}`))
  }
  lines.push(' */')

  return lines
}

const getHoverConstructorTypeParameters = ({ componentName, docsUrl, extraParameters = '' }) => {
  const parameters = [
    ...(docsUrl ? [`${componentName}文档 = '${docsUrl}'`] : []),
    ...(extraParameters ? [extraParameters.slice(1, -1)] : []),
  ]

  return parameters.length ? `<${parameters.join(', ')}>` : ''
}

const formatSlotsType = (slots = []) => {
  if (slots === 'any') return 'Record<string, (...args: any[]) => any>'
  if (!slots.length) return ''

  const slotLines = slots.flatMap((slot) => {
    if (typeof slot === 'string') return `    ${slot}?: () => any`

    return [...(slot.jsDoc ? [`    ${slot.jsDoc}`] : []), `    ${slot.name}?: () => any`]
  })

  return ['{', ...slotLines, '  }'].join('\n')
}

const getSlotsType = (typedComponent) => {
  if (typedComponent?.allowAnySlots) {
    const explicitSlotsType = formatSlotsType(typedComponent?.slots)
    return explicitSlotsType
      ? `${explicitSlotsType} & Record<string, (...args: any[]) => any>`
      : 'Record<string, (...args: any[]) => any>'
  }

  return formatSlotsType(typedComponent?.slots)
}

const getInstallableComponentTypeParams = (typedComponent) => {
  const params = [typedComponent.typeName]

  const slotsType = getSlotsType(typedComponent)
  if (typedComponent.emitsTypeName || slotsType) {
    params.push(typedComponent.emitsTypeName || '{}')
  }

  if (slotsType) {
    params.push(slotsType)
  }

  return params.join(',\n  ')
}

const getDocumentedInstallableTypeLines = ({ componentName, docsUrl, baseTypeName, declaration }) => [
  `${declaration} {`,
  `  install: ${baseTypeName}['install']`,
  `  new ${getHoverConstructorTypeParameters({ componentName, docsUrl })}(...args: any[]): InstanceType<${baseTypeName}>`,
  '}',
]

const getWrapperSlotsType = (baseSlotsType, typedComponent) => {
  const ownSlotsType = getSlotsType(typedComponent)
  return ownSlotsType ? `${baseSlotsType} & ${ownSlotsType}` : baseSlotsType
}

const findInterfaceDeclaration = (sourceFile, interfaceName) => {
  let match

  const visit = (node) => {
    if (ts.isInterfaceDeclaration(node) && node.name.text === interfaceName) {
      match = node
      return
    }

    ts.forEachChild(node, visit)
  }

  visit(sourceFile)
  return match
}

const getPropertyNameText = (nameNode, sourceFile) => {
  if (ts.isIdentifier(nameNode) || ts.isStringLiteral(nameNode) || ts.isNumericLiteral(nameNode)) {
    return nameNode.text
  }

  return nameNode.getText(sourceFile)
}

const getPropertyDeclarationNameText = (nameNode, sourceFile) => {
  if (ts.isIdentifier(nameNode)) return nameNode.text
  return nameNode.getText(sourceFile)
}

const getJsDocText = (node, sourceFile) => {
  const jsDocs = node.jsDoc ?? []
  return jsDocs.map((doc) => doc.getText(sourceFile))
}

const getTypeParameterDefaults = (declaration, sourceFile) =>
  new Map(
    (declaration.typeParameters ?? [])
      .filter((typeParameter) => typeParameter.default)
      .map((typeParameter) => [typeParameter.name.text, typeParameter.default.getText(sourceFile)]),
  )

const applyTypeParameterDefaults = (typeText, typeParameterDefaults) => {
  let nextTypeText = typeText

  typeParameterDefaults.forEach((defaultType, typeParameterName) => {
    nextTypeText = nextTypeText.replace(new RegExp(`\\b${typeParameterName}\\b`, 'g'), defaultType)
  })

  return nextTypeText
}

const collectInterfaceProps = ({ sourcePath, interfaceName }, seen = new Set()) => {
  const cacheKey = `${sourcePath}:${interfaceName}`
  if (seen.has(cacheKey)) return []
  seen.add(cacheKey)

  const sourceText = readFileSync(sourcePath, 'utf-8')
  const sourceFile = ts.createSourceFile(sourcePath, sourceText, ts.ScriptTarget.Latest, true)
  const declaration = findInterfaceDeclaration(sourceFile, interfaceName)

  if (!declaration) {
    throw new Error(`Cannot find interface ${interfaceName} in ${sourcePath}`)
  }

  const inheritedProps = (declaration.heritageClauses ?? [])
    .flatMap((clause) => clause.types)
    .map((typeNode) => typeNode.expression.getText(sourceFile))
    .flatMap((extendedInterfaceName) =>
      collectInterfaceProps({ sourcePath, interfaceName: extendedInterfaceName }, seen),
    )

  const typeParameterDefaults = getTypeParameterDefaults(declaration, sourceFile)
  const ownProps = declaration.members.filter(ts.isPropertySignature).map((member) => ({
    name: getPropertyDeclarationNameText(member.name, sourceFile),
    omitKey: getPropertyNameText(member.name, sourceFile),
    optional: Boolean(member.questionToken),
    type: applyTypeParameterDefaults(member.type?.getText(sourceFile) ?? 'any', typeParameterDefaults),
    jsDoc: getJsDocText(member, sourceFile),
  }))

  return [...inheritedProps, ...ownProps]
}

for (const [componentName, aliases] of SIZE_ALIAS_COMPONENTS) {
  const hoverProps = TYPED_COMPONENT_PROPS.get(componentName)?.hoverProps
  if (!hoverProps) throw new Error(`${componentName} 缺少尺寸别名的类型生成配置`)
  const dimensionProps = new Map(collectInterfaceProps(hoverProps).map((prop) => [prop.omitKey, prop]))
  for (const alias of aliases) {
    const original = alias === 'w' ? 'width' : 'height'
    if (!dimensionProps.has(original) || !dimensionProps.has(alias)) {
      throw new Error(`${componentName} 必须同时声明 ${original} 和 ${alias}`)
    }
    for (const name of [original, alias]) {
      if (!dimensionProps.get(name)?.type.includes('boolean')) {
        throw new Error(`${componentName} 的 ${name} 必须支持裸写布尔值`)
      }
    }
  }
}

const dimensionPropKeys = new Set(['w', 'width', 'h', 'height'])
// 全局样式属性由 component-props.d.ts 提供；内外边距的裸写布尔类型也由此进入各组件声明。
const sharedStylePropsType = 'SybzStyleProps'
const hasDimensionProps = (hoverProps) =>
  collectInterfaceProps(hoverProps).some((prop) => dimensionPropKeys.has(prop.omitKey))
const hasThemeProps = (hoverProps) => collectInterfaceProps(hoverProps).some((prop) => prop.omitKey === 'theme')
const getCompactPropsImportNames = (hoverProps) => [
  ...(hasDimensionProps(hoverProps) ? ['SybzDimensionProps'] : []),
  ...(hasThemeProps(hoverProps) ? ['SybzThemeProps'] : []),
  sharedStylePropsType,
]

const getExpandedPropsLines = ({ hoverProps, inheritedProps }) => {
  const props = collectInterfaceProps(hoverProps)
  const visibleProps = props.filter((prop) => !dimensionPropKeys.has(prop.omitKey) && prop.omitKey !== 'theme')
  const compactProps = [
    ...(props.some((prop) => dimensionPropKeys.has(prop.omitKey))
      ? [`SybzDimensionProps<${hoverProps.interfaceName}>`]
      : []),
    ...(props.some((prop) => prop.omitKey === 'theme') ? [`SybzThemeProps<${hoverProps.interfaceName}>`] : []),
  ]
  const compactPropsSuffix = compactProps.length ? ` & ${compactProps.join(' & ')}` : ''
  const stylePropsType = hoverProps.excludeStylePropKeys?.length
    ? `Omit<${sharedStylePropsType}, ${hoverProps.excludeStylePropKeys.map((key) => `'${key}'`).join(' | ')}>`
    : sharedStylePropsType
  const lines = ['{']

  visibleProps.forEach((prop) => {
    prop.jsDoc.forEach((comment) => {
      lines.push(...comment.split('\n').map((line) => `  ${line}`))
    })
    lines.push(`  ${prop.name}${prop.optional ? '?' : ''}: ${prop.type}`)
  })

  if (!inheritedProps.length) {
    lines.push(`} & ${stylePropsType}${compactPropsSuffix}`)
    return lines
  }

  inheritedProps.forEach(({ type, extraOmitKeys = [] }, index) => {
    lines.push(`${index === 0 ? '}' : ''} & Omit<`)
    lines.push(`  ${type},`)
    props.forEach((prop) => {
      lines.push(`  | '${prop.omitKey}'`)
    })
    extraOmitKeys.forEach((key) => {
      lines.push(`  | ${key}`)
    })
    hoverProps.excludedInheritedPropKeys?.forEach((key) => {
      lines.push(`  | '${key}'`)
    })
    lines.push('>')
  })

  // 追加全局样式简写属性
  lines[lines.length - 1] = `${lines[lines.length - 1]} & ${stylePropsType}${compactPropsSuffix}`

  return lines
}

const ELEMENT_WRAPPER_CONFIGS = {
  configProvider: {
    valueImports: ['ElConfigProvider'],
    instances: [{ name: 'ElConfigProviderInstance', component: 'ElConfigProvider' }],
    inheritedProps: [{ type: "ElConfigProviderInstance['$props']" }],
    description: 'Element Plus ConfigProvider',
  },
  markdown: {
    importSource: 'md-editor-v3',
    valueImports: ['MdEditor'],
    instances: [{ name: 'MdEditorInstance', component: 'MdEditor' }],
    inheritedProps: [{ type: "MdEditorInstance['$props']", extraOmitKeys: ["'sanitize'"] }],
    description: 'md-editor-v3',
  },
  button: {
    valueImports: ['ElButton'],
    instances: [{ name: 'ElButtonInstance', component: 'ElButton' }],
    inheritedProps: [{ type: "ElButtonInstance['$props']" }],
    description: 'Element Plus Button',
  },
  checkbox: {
    valueImports: ['ElCheckboxGroup'],
    instances: [{ name: 'ElCheckboxGroupInstance', component: 'ElCheckboxGroup' }],
    inheritedProps: [{ type: "ElCheckboxGroupInstance['$props']" }],
    description: 'Element Plus CheckboxGroup',
  },
  datePicker: {
    valueImports: ['ElDatePicker'],
    instances: [{ name: 'ElDatePickerInstance', component: 'ElDatePicker' }],
    inheritedProps: [{ type: "ElDatePickerInstance['$props']" }],
    description: 'Element Plus DatePicker',
  },
  descriptions: {
    valueImports: ['ElDescriptions'],
    instances: [{ name: 'ElDescriptionsInstance', component: 'ElDescriptions' }],
    inheritedProps: [{ type: "ElDescriptionsInstance['$props']" }],
    description: 'Element Plus Descriptions, supports custom width',
  },
  dialog: {
    valueImports: ['ElDialog'],
    typeImports: ['ElDrawer'],
    instances: [
      { name: 'ElDialogInstance', component: 'ElDialog' },
      { name: 'ElDrawerInstance', component: 'ElDrawer' },
    ],
    inheritedProps: [
      { type: "ElDialogInstance['$props']" },
      {
        type: "ElDrawerInstance['$props']",
        extraOmitKeys: ["keyof ElDialogInstance['$props']"],
      },
    ],
    description: 'Element Plus Dialog/Drawer',
  },
  drawer: {
    valueImports: ['ElDrawer'],
    instances: [{ name: 'ElDrawerInstance', component: 'ElDrawer' }],
    inheritedProps: [{ type: "ElDrawerInstance['$props']" }],
    description: 'Element Plus Drawer',
  },
  empty: {
    valueImports: ['ElEmpty'],
    instances: [{ name: 'ElEmptyInstance', component: 'ElEmpty' }],
    inheritedProps: [{ type: "ElEmptyInstance['$props']", extraOmitKeys: ["'description'"] }],
    description: 'Element Plus Empty',
  },
  form: {
    valueImports: ['ElForm'],
    instances: [{ name: 'ElFormInstance', component: 'ElForm' }],
    inheritedProps: [{ type: "ElFormInstance['$props']" }],
    description: 'Element Plus Form',
  },
  input: {
    valueImports: ['ElInput'],
    instances: [{ name: 'ElInputInstance', component: 'ElInput' }],
    inheritedProps: [{ type: "ElInputInstance['$props']" }],
    description: 'Element Plus Input',
  },
  image: {
    valueImports: ['ElImage'],
    instances: [{ name: 'ElImageInstance', component: 'ElImage' }],
    inheritedProps: [{ type: "ElImageInstance['$props']" }],
    description: 'Element Plus Image',
  },
  inputNumber: {
    valueImports: ['ElInputNumber'],
    instances: [{ name: 'ElInputNumberInstance', component: 'ElInputNumber' }],
    inheritedProps: [{ type: "ElInputNumberInstance['$props']" }],
    description: 'Element Plus InputNumber',
  },
  popover: {
    valueImports: ['ElPopover'],
    instances: [{ name: 'ElPopoverInstance', component: 'ElPopover' }],
    inheritedProps: [{ type: "ElPopoverInstance['$props']" }],
    description: 'Element Plus Popover',
  },
  progress: {
    valueImports: ['ElProgress'],
    instances: [{ name: 'ElProgressInstance', component: 'ElProgress' }],
    inheritedProps: [{ type: "ElProgressInstance['$props']" }],
    description: 'Element Plus Progress',
  },
  upload: {
    valueImports: ['ElUpload'],
    instances: [{ name: 'ElUploadInstance', component: 'ElUpload' }],
    inheritedProps: [
      {
        type: "ElUploadInstance['$props']",
        extraOmitKeys: ["'fileList' | 'httpRequest' | 'beforeUpload'"],
      },
    ],
    description: 'Element Plus Upload',
  },
  radio: {
    valueImports: ['ElRadioGroup'],
    instances: [{ name: 'ElRadioGroupInstance', component: 'ElRadioGroup' }],
    inheritedProps: [{ type: "ElRadioGroupInstance['$props']" }],
    description: 'Element Plus RadioGroup',
  },
  row: {
    valueImports: ['ElRow'],
    instances: [{ name: 'ElRowInstance', component: 'ElRow' }],
    inheritedProps: [{ type: "ElRowInstance['$props']" }],
    description: 'Element Plus Row',
  },
  select: {
    valueImports: ['ElSelect'],
    instances: [{ name: 'ElSelectInstance', component: 'ElSelect' }],
    inheritedProps: [{ type: "ElSelectInstance['$props']" }],
    description: 'Element Plus Select，支持 simple 布尔简写与 multiple 组合，直接使用基础类型选项数组。',
  },
  switch: {
    valueImports: ['ElSwitch'],
    instances: [{ name: 'ElSwitchInstance', component: 'ElSwitch' }],
    inheritedProps: [{ type: "ElSwitchInstance['$props']" }],
    description: 'Element Plus Switch',
  },
  tabs: {
    valueImports: ['ElTabs'],
    instances: [{ name: 'ElTabsInstance', component: 'ElTabs' }],
    inheritedProps: [{ type: "ElTabsInstance['$props']" }],
    description: 'Element Plus Tabs',
  },
  tag: {
    valueImports: ['ElTag'],
    instances: [{ name: 'ElTagInstance', component: 'ElTag' }],
    inheritedProps: [{ type: "ElTagInstance['$props']" }],
    description: 'Element Plus Tag',
  },
  table: {
    valueImports: ['ElTable'],
    instances: [{ name: 'ElTableInstance', component: 'ElTable' }],
    inheritedProps: [{ type: "ElTableInstance['$props']" }],
    description:
      'Element Plus Table；s-table 自有属性包括主题、背景色、border（默认 true）、simple（默认 true；简洁或无边框模式下鼠标移入表头才显示列间线）、disabled（禁用分页和操作按钮）、showOverflowTooltip（所有列的默认值，单列配置优先）、分页、选择和列配置。',
  },
  tooltip: {
    valueImports: ['ElTooltip'],
    instances: [{ name: 'ElTooltipInstance', component: 'ElTooltip' }],
    inheritedProps: [{ type: "ElTooltipInstance['$props']" }],
    description: 'Element Plus Tooltip',
  },
}

const getNormalizedImportPath = (fromDir, importPath) => {
  const relativeImportPath = toPosixPath(
    relative(fromDir, importPath)
      .replace(/\.d\.ts$/, '')
      .replace(/\.ts$/, ''),
  )
  return relativeImportPath.startsWith('.') ? relativeImportPath : `./${relativeImportPath}`
}

const getHoverPropsImportTypeNames = (typedComponent) =>
  typedComponent.hoverProps.importTypeNames ?? [typedComponent.hoverProps.interfaceName]

const pushPublicPropsTypeLines = (wrapperLines, typedComponent, inheritedProps) => {
  const selfPropsType = typedComponent.hoverProps.interfaceName
  wrapperLines.push(`export type ${typedComponent.publicPropsTypeName} = ${selfPropsType} &`)
  inheritedProps.forEach(({ type, extraOmitKeys = [] }, index) => {
    const omitKeys = [
      `keyof ${selfPropsType}`,
      ...extraOmitKeys,
      ...(typedComponent.hoverProps.excludedInheritedPropKeys ?? []).map((key) => `'${key}'`),
    ].join(' | ')
    const suffix = index === inheritedProps.length - 1 ? '' : ' &'
    wrapperLines.push(`  Omit<${type}, ${omitKeys}>${suffix}`)
  })
}

const buildElementWrapperLines = ({ componentName, typedComponent, wrapperDir, wrapperConfig, docsUrl }) => {
  const normalizedPropsImportPath = getNormalizedImportPath(
    wrapperDir,
    typedComponent.propsImportPath ?? typedComponent.importPath,
  )
  const propsImportNames = getHoverPropsImportTypeNames(typedComponent).join(', ')
  const primaryInstance = wrapperConfig.instances[0]
  const wrapperLines = [
    `import { ${wrapperConfig.valueImports.join(', ')} } from '${wrapperConfig.importSource ?? 'element-plus'}'`,
    ...(wrapperConfig.typeImports?.length
      ? [`import type { ${wrapperConfig.typeImports.join(', ')} } from 'element-plus'`]
      : []),
    ...(typedComponent.hoverProps.extraImportLines ?? []),
    `import type { ${propsImportNames} } from '${normalizedPropsImportPath}'`,
    `import type { ${getCompactPropsImportNames(typedComponent.hoverProps).join(', ')} } from '${getNormalizedImportPath(wrapperDir, componentPropsPath)}'`,
    '',
    ...wrapperConfig.instances.map(({ name, component }) => `type ${name} = InstanceType<typeof ${component}>`),
    '',
  ]

  wrapperLines.push(
    ...getComponentDocCommentLines({
      docsUrl,
      description: typedComponent.description,
      details: [`先提示 sybz 自身属性，再提示 ${wrapperConfig.description} 的公开属性。`],
    }),
  )

  pushPublicPropsTypeLines(wrapperLines, typedComponent, wrapperConfig.inheritedProps)
  wrapperLines.push('')
  wrapperLines.push(...getComponentDocCommentLines({ docsUrl }))
  wrapperLines.push(`export type ${typedComponent.exportedComponentTypeName} = {`)
  wrapperLines.push("  install: (app: import('vue').App) => void")
  wrapperLines.push(`  new ${getHoverConstructorTypeParameters({ componentName, docsUrl })}(): {`)
  const propsLines = getExpandedPropsLines({
    hoverProps: typedComponent.hoverProps,
    inheritedProps: wrapperConfig.inheritedProps,
  })
  wrapperLines.push(`    $props: ${propsLines[0]}`)
  wrapperLines.push(...propsLines.slice(1).map((line) => `    ${line}`))
  wrapperLines.push(`    $emit: ${typedComponent.emitsMember ?? `${primaryInstance.name}['$emit']`}`)
  wrapperLines.push(`    $slots: ${getWrapperSlotsType(`${primaryInstance.name}['$slots']`, typedComponent)}`)
  for (const member of typedComponent.instanceMembers ?? []) {
    wrapperLines.push(`    ${member}`)
  }
  wrapperLines.push('  }')
  wrapperLines.push('}')
  wrapperLines.push('')
  wrapperLines.push(...getComponentDocCommentLines({ docsUrl }))
  wrapperLines.push(`declare const ${componentName}: ${typedComponent.exportedComponentTypeName}`)
  wrapperLines.push(`export default ${componentName}`)
  wrapperLines.push('')

  return wrapperLines
}

const buildOwnWrapperLines = ({ componentName, typedComponent, wrapperDir, docsUrl }) => {
  const normalizedPropsImportPath = getNormalizedImportPath(wrapperDir, typedComponent.importPath)
  const propsImportNames = getHoverPropsImportTypeNames(typedComponent).join(', ')
  const componentTypeName = typedComponent.exportedComponentTypeName ?? `${componentName}Component`
  const wrapperLines = [
    ...(typedComponent.hoverProps.extraImportLines ?? []),
    `import type { ${propsImportNames} } from '${normalizedPropsImportPath}'`,
    `import type { ${getCompactPropsImportNames(typedComponent.hoverProps).join(', ')} } from '${getNormalizedImportPath(wrapperDir, componentPropsPath)}'`,
    '',
  ]

  wrapperLines.push(
    ...getComponentDocCommentLines({
      docsUrl,
      description: typedComponent.description,
      details: ['先提示 sybz 自身属性。'],
    }),
  )

  if (typedComponent.publicPropsTypeName) {
    wrapperLines.push(`export type ${typedComponent.publicPropsTypeName} = ${typedComponent.typeName}`)
    wrapperLines.push('')
  }

  wrapperLines.push(
    typedComponent.hoverConstructorTypeParameters
      ? `declare const ${componentName}: {`
      : `export type ${componentTypeName} = {`,
  )
  wrapperLines.push("  install: (app: import('vue').App) => void")
  wrapperLines.push(
    `  new ${getHoverConstructorTypeParameters({ componentName, docsUrl, extraParameters: typedComponent.hoverConstructorTypeParameters })}(): {`,
  )
  const propsLines = getExpandedPropsLines({
    hoverProps: typedComponent.hoverProps,
    inheritedProps: [],
  })
  wrapperLines.push(`    $props: ${propsLines[0]}`)
  wrapperLines.push(...propsLines.slice(1).map((line) => `    ${line}`))
  const ownSlotsType = getSlotsType(typedComponent)
  if (ownSlotsType) {
    wrapperLines.push(`    $slots: ${ownSlotsType}`)
  }
  for (const member of typedComponent.instanceMembers ?? []) {
    wrapperLines.push(`    ${member}`)
  }
  wrapperLines.push('  }')
  wrapperLines.push('}')
  wrapperLines.push('')
  wrapperLines.push(...getComponentDocCommentLines({ docsUrl }))
  wrapperLines.push(
    typedComponent.hoverConstructorTypeParameters
      ? `export type ${componentTypeName} = typeof ${componentName}`
      : `declare const ${componentName}: ${componentTypeName}`,
  )
  wrapperLines.push(`export default ${componentName}`)
  wrapperLines.push('')

  return wrapperLines
}

const collectComponentEntries = () => {
  const groups = [
    { baseDir: componentsDir, segments: [] },
    { baseDir: resolve(componentsDir, 'company'), segments: ['company'] },
  ]

  return groups.flatMap(({ baseDir, segments }) => {
    if (!segments.length) {
      return readdirSync(baseDir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !EXCLUDED_COMPONENT_DIRS.has(entry.name))
        .map((entry) => ({
          dirName: entry.name,
          componentPath: entry.name,
          wrapperPath: `./types/components/${entry.name}`,
          wrapperFilePath: resolve(componentTypeDir, `${entry.name}.d.ts`),
        }))
    }

    return readdirSync(baseDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && entry.name !== 'chart')
      .map((entry) => ({
        dirName: entry.name,
        componentPath: `${segments.join('/')}/${entry.name}`,
        wrapperPath: `./types/components/${segments.join('/')}/${entry.name}`,
        wrapperFilePath: resolve(componentTypeDir, segments.join('/'), `${entry.name}.d.ts`),
      }))
  })
}

const allComponentEntries = collectComponentEntries()
  .map(({ dirName, componentPath, wrapperPath, wrapperFilePath }) => {
    const componentName = `S${toPascalCase(dirName)}`
    return {
      componentName,
      componentPath,
      tagName: `s-${toKebabCase(dirName)}`,
      wrapperPath,
      wrapperFilePath,
      docsUrl: getDocsUrlFromWrapperPath(wrapperPath),
      instanceTypeName: `${componentName}Instance`,
      publicPropsTypeName: `${componentName}PublicProps`,
    }
  })
  .sort((left, right) => left.componentName.localeCompare(right.componentName))

const mainComponentEntries = allComponentEntries.filter(
  ({ componentPath }) => !CHART_COMPONENT_PATHS.has(componentPath),
)
const rootDeclarationPath = resolve(rootDir, 'packages/index.d.ts')
const rootDeclaration = readFileSync(rootDeclarationPath, 'utf-8')
const namedExportsStart = '// @generated named-component-exports:start'
const namedExportsEnd = '// @generated named-component-exports:end'
const namedExportsPattern = new RegExp(`${namedExportsStart}[\\s\\S]*?${namedExportsEnd}`)
if (!namedExportsPattern.test(rootDeclaration)) {
  throw new Error('packages/index.d.ts 缺少具名组件导出标记')
}
await writeDeclarationFile(
  rootDeclarationPath,
  rootDeclaration.replace(
    namedExportsPattern,
    [
      namedExportsStart,
      ...mainComponentEntries
        .filter(({ componentName }) => componentName !== 'SSvg')
        .map(
          ({ componentName, componentPath }) =>
            `export { default as ${componentName} } from './types/components/${componentPath}'`,
        ),
      namedExportsEnd,
    ].join('\n'),
  ),
)
// package.json 的 ./components/* 子路径与独立构建都依赖每个组件的 index.ts。
for (const { componentPath } of mainComponentEntries) {
  const entryPath = resolve(componentsDir, componentPath, 'index.ts')
  if (!existsSync(entryPath)) {
    throw new Error(`单组件导出缺少入口：${relative(rootDir, entryPath)}`)
  }
}
const chartComponentEntries = allComponentEntries.filter(({ componentPath }) =>
  CHART_COMPONENT_PATHS.has(componentPath),
)

const existingTableImports = `import type {
  STableButton as STableButtonType,
  STableColumn as STableColumnType,
  STablePageAttrs as STablePageAttrsType,
  STableProps as STablePropsType,
  TableCellContext as TableCellContextType,
  TableCallbackContext as TableCallbackContextType,
  TableColumnList as TableColumnListType,
  TableFilterContext as TableFilterContextType,
  TableFilter as TableFilterType,
  TableModelValue as TableModelValueType,
  TablePageChangePayload as TablePageChangePayloadType,
  TableSelectionType as TableSelectionTypeType,
} from './types/table'`

const tableAliases = [
  'TableBtnItem = STableButtonType',
  'TableColumnItem = STableColumnType',
  'TableColumnList = TableColumnListType',
  'TableCellContext = TableCellContextType',
  'TableCallbackContext = TableCallbackContextType',
  'TableFilter = TableFilterType',
  'TableFilterContext = TableFilterContextType',
  'TableModelValue = TableModelValueType',
  'TablePageChangePayload = TablePageChangePayloadType',
  'STablePageAttrs = STablePageAttrsType',
  'TableSelectionType = TableSelectionTypeType',
  'STableProps = STablePropsType',
]

const buildComponentDeclarationLines = (componentEntries, { declarationDir, includeTableAliases = false } = {}) => {
  const lines = [
    ...(includeTableAliases ? [existingTableImports] : []),
    "import type { AllowedComponentProps, ComponentCustomProps, VNodeProps } from 'vue'",
    '',
    'type ComponentInstance<T> = T extends new (...args: any[]) => infer R ? R : never',
    'type JSXComponentProps<Props> = Props & VNodeProps & AllowedComponentProps & ComponentCustomProps & { children?: any }',
    '',
  ]

  if (includeTableAliases && tableAliases.length) {
    lines.push('declare global {')
    tableAliases.forEach((line) => {
      lines.push(`  type ${line}`)
    })
    lines.push('}')
    lines.push('')
  }

  lines.push("declare module 'vue' {")
  lines.push('  interface ComponentCustomProperties {')
  lines.push("    $toast: typeof import('@sybz-components/utils').$toast")
  lines.push('  }')
  lines.push('  export interface GlobalComponents {')
  componentEntries.forEach(({ componentName, componentPath, tagName, wrapperFilePath, docsUrl }) => {
    const typedComponent = TYPED_COMPONENT_PROPS.get(componentName)
    const wrapperImportPath = getNormalizedImportPath(declarationDir, wrapperFilePath)
    const componentType = typedComponent?.exportedComponentTypeName
      ? `import('${wrapperImportPath}').${typedComponent.exportedComponentTypeName}`
      : `(typeof import('${wrapperImportPath}'))['default']`
    const globalComponentType = typedComponent?.useDefaultExportForGlobal
      ? `(typeof import('${wrapperImportPath}'))['default']`
      : componentType

    const description = ASYNC_DEFAULT_COMPONENT_PATHS.has(componentPath)
      ? `${typedComponent?.description || ''}默认插件在首次渲染时加载此组件。`
      : typedComponent?.description
    getComponentDocCommentLines({ docsUrl, description }).forEach((line) => {
      lines.push(`    ${line}`)
    })
    lines.push(`    ${componentName}: ${globalComponentType}`)

    const templateTagName = typedComponent?.tagName || tagName
    if (templateTagName) {
      getComponentDocCommentLines({ docsUrl, description }).forEach((line) => {
        lines.push(`    ${line}`)
      })
      lines.push(`    '${templateTagName}': ${globalComponentType}`)
    }
  })
  lines.push('  }')
  lines.push('}')
  lines.push('')

  componentEntries.forEach(({ componentName, wrapperFilePath, instanceTypeName, publicPropsTypeName }) => {
    const typedComponent = TYPED_COMPONENT_PROPS.get(componentName)
    const wrapperImportPath = getNormalizedImportPath(declarationDir, wrapperFilePath)
    const componentType = typedComponent?.exportedComponentTypeName
      ? `import('${wrapperImportPath}').${typedComponent.exportedComponentTypeName}`
      : `(typeof import('${wrapperImportPath}'))['default']`

    lines.push(`export type ${componentName}Component = ${componentType}`)
    lines.push(`export type ${instanceTypeName} = ComponentInstance<${componentName}Component>`)
    if (typedComponent?.publicPropsTypeName) {
      lines.push(
        `export type ${publicPropsTypeName} = import('${wrapperImportPath}').${typedComponent.publicPropsTypeName}`,
      )
    } else {
      lines.push(`export type ${publicPropsTypeName} = ${instanceTypeName}['$props']`)
    }
    lines.push('')
  })

  lines.push('declare global {')
  lines.push('  namespace JSX {')
  lines.push('    export interface IntrinsicElements {')
  componentEntries.forEach(({ componentName, tagName, publicPropsTypeName }) => {
    const typedComponent = TYPED_COMPONENT_PROPS.get(componentName)
    const templateTagName = typedComponent?.tagName || tagName

    if (templateTagName) {
      lines.push(`      '${templateTagName}': JSXComponentProps<${publicPropsTypeName}>`)
    }
  })
  lines.push('    }')
  lines.push('  }')
  lines.push('}')
  lines.push('')

  lines.push('export {}')
  lines.push('')

  return lines
}

await writeDeclarationFile(
  outputPath,
  buildComponentDeclarationLines(mainComponentEntries, {
    declarationDir: dirname(outputPath),
    includeTableAliases: true,
  }).join('\n'),
)
await writeDeclarationFile(
  chartComponentsOutputPath,
  buildComponentDeclarationLines(chartComponentEntries, { declarationDir: dirname(chartComponentsOutputPath) }).join(
    '\n',
  ),
)

for (const { componentName, wrapperFilePath, docsUrl } of allComponentEntries) {
  const typedComponent = TYPED_COMPONENT_PROPS.get(componentName)
  const wrapperDir = dirname(wrapperFilePath)
  const elementWrapperConfig = ELEMENT_WRAPPER_CONFIGS[typedComponent?.explicitComponentType]

  if (typedComponent?.hoverProps && elementWrapperConfig) {
    await writeDeclarationFile(
      wrapperFilePath,
      buildElementWrapperLines({
        componentName,
        typedComponent,
        wrapperDir,
        wrapperConfig: elementWrapperConfig,
        docsUrl,
      }).join('\n'),
    )
    continue
  }

  if (typedComponent?.hoverProps) {
    await writeDeclarationFile(
      wrapperFilePath,
      buildOwnWrapperLines({
        componentName,
        typedComponent,
        wrapperDir,
        docsUrl,
      }).join('\n'),
    )
    continue
  }

  const sharedImportPath = toPosixPath(
    relative(wrapperDir, resolve(componentTypeDir, '_shared.d.ts')).replace(/\.d\.ts$/, ''),
  )
  const wrapperLines = [
    `import type { InstallableComponent } from '${sharedImportPath.startsWith('.') ? sharedImportPath : `./${sharedImportPath}`}'`,
  ]

  if (typedComponent) {
    const importedTypeNames = [typedComponent.typeName, typedComponent.emitsTypeName].filter(Boolean).join(', ')
    if (typedComponent.publicPropsTypeName) {
      wrapperLines.unshift("import type { AllowedComponentProps, ComponentCustomProps, VNodeProps } from 'vue'")
    }
    if (typedComponent.importPath) {
      const propsImportPath = toPosixPath(relative(wrapperDir, typedComponent.importPath).replace(/\.d\.ts$/, ''))
      const normalizedPropsImportPath = propsImportPath.startsWith('.') ? propsImportPath : `./${propsImportPath}`
      wrapperLines.push(`import type { ${importedTypeNames} } from '${normalizedPropsImportPath}'`)
    }
    wrapperLines.push('')
    const componentTypeParams = getInstallableComponentTypeParams(typedComponent)

    if (typedComponent.publicPropsTypeName) {
      wrapperLines.push(`export type ${typedComponent.publicPropsTypeName} = ${typedComponent.typeName} &`)
      wrapperLines.push('  VNodeProps &')
      wrapperLines.push('  AllowedComponentProps &')
      wrapperLines.push('  ComponentCustomProps & {')
      if (typedComponent.publicClickEvent) {
        wrapperLines.push('    onClick?: (evt: MouseEvent) => any')
      }
      wrapperLines.push('  }')
      wrapperLines.push('')
    }

    if (typedComponent.exportedComponentTypeName) {
      wrapperLines.push(
        ...getComponentDocCommentLines({
          docsUrl,
          description: typedComponent.description,
          details: ['支持组件公开属性，并扩展 sybz 自身属性。'],
        }),
      )
      if (docsUrl) {
        const baseTypeName = `${componentName}Installable`
        wrapperLines.push(`type ${baseTypeName} = InstallableComponent<${componentTypeParams}>`)
        wrapperLines.push(
          ...getDocumentedInstallableTypeLines({
            componentName,
            docsUrl,
            baseTypeName,
            declaration: `export type ${typedComponent.exportedComponentTypeName} =`,
          }),
        )
      } else {
        wrapperLines.push(
          `export interface ${typedComponent.exportedComponentTypeName} extends InstallableComponent<${componentTypeParams}> {}`,
        )
      }
      wrapperLines.push('')
      wrapperLines.push(...getComponentDocCommentLines({ docsUrl }))
      wrapperLines.push(`declare const ${componentName}: ${typedComponent.exportedComponentTypeName}`)
    } else {
      wrapperLines.push(
        ...getComponentDocCommentLines({
          docsUrl,
          description: typedComponent.description,
          details: ['支持组件公开属性，并扩展 sybz 自身属性。'],
        }),
      )
      if (docsUrl) {
        const baseTypeName = `${componentName}Installable`
        wrapperLines.push(`type ${baseTypeName} = InstallableComponent<${componentTypeParams}>`)
        wrapperLines.push(
          ...getDocumentedInstallableTypeLines({
            componentName,
            docsUrl,
            baseTypeName,
            declaration: `declare const ${componentName}:`,
          }),
        )
      } else {
        wrapperLines.push(`declare const ${componentName}: InstallableComponent<${componentTypeParams}>`)
      }
    }
  } else {
    wrapperLines.push('')
    wrapperLines.push(...getComponentDocCommentLines({ docsUrl }))
    if (docsUrl) {
      const baseTypeName = `${componentName}Installable`
      wrapperLines.push(`type ${baseTypeName} = InstallableComponent`)
      wrapperLines.push(
        ...getDocumentedInstallableTypeLines({
          componentName,
          docsUrl,
          baseTypeName,
          declaration: `declare const ${componentName}:`,
        }),
      )
    } else {
      wrapperLines.push(`declare const ${componentName}: InstallableComponent`)
    }
  }

  wrapperLines.push(`export default ${componentName}`)
  wrapperLines.push('')

  await writeDeclarationFile(wrapperFilePath, wrapperLines.join('\n'))
}

if (checkOnly && outdatedDeclarationFiles.length) {
  console.error('以下组件类型声明不是最新生成结果：')
  outdatedDeclarationFiles.forEach((filePath) => console.error(`- ${filePath}`))
  console.error('请先执行 pnpm types:generate，并提交生成后的类型声明。')
  process.exitCode = 1
}
