import DefaultTheme from 'vitepress/theme'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import locale from 'element-plus/es/locale/lang/zh-cn'
import { h, reactive, ref, watch } from 'vue'
import '/public/css/index.css'
import './assets/styles/index.css'

// 图标并进行全局注册
import * as echarts from 'echarts' // 引入echarts

import OTip from '../vitepress/components/oTip/index.vue'
import ChangelogContent from './components/ChangelogContent.vue'
import ApiIntro from '../../shared/ApiIntro.vue'
import ComponentQuickSidebar from '../../shared/ComponentQuickSidebar.vue'
import DocBasicUsage from '../../shared/DocBasicUsage.vue'
import RouteHistoryControls from '../../shared/RouteHistoryControls.vue'
import DocRefreshButton from '../../shared/DocRefreshButton.vue'
import ScrollPositionRestore from '../../shared/ScrollPositionRestore.vue'
import OverviewDemo from '../../components/overview/OverviewDemo.vue'

import { VPDemo } from '../vitepress'
import * as utils from '@/utils/src/index.ts'
import Logo from './logo.vue'
import { docThemeState } from './theme'
import ThemeSelector from './components/ThemeSelector.vue'
// utils.configureUtils({ theme: 'shijingshan' })

// 基于element-plus二次封装基础组件
import '../../../packages/styles/index.scss'
import '../../../packages/styles/utilities.scss'

// import 'virtual:svg-icons-register'
import 'virtual:svg-icons-register'

const refreshKey = ref(0)

export default {
  ...DefaultTheme,
  Layout() {
    return h(
      DefaultTheme.Layout,
      { key: refreshKey.value },
      {
        'nav-bar-title-before': () => h(Logo),
        'nav-bar-content-before': () => h(RouteHistoryControls),
        'nav-bar-content-after': () => [h(DocRefreshButton, { onRefresh: () => refreshKey.value++ }), h(ThemeSelector)],
        'layout-bottom': () => [h(ComponentQuickSidebar), h(ScrollPositionRestore)],
      },
    )
  },
  async enhanceApp(ctx) {
    let componentModule
    let chartComponentModule

    if (import.meta.env.DEV) {
      componentModule = await import('@/index.ts')
      chartComponentModule = await import('@/components/company/chart/index.ts')
    } else {
      await import('~dist/style.css')
      await import('~dist/utilities.css')
      await import('~dist/charts-style.css')
      componentModule = await import('~dist/sybz-components-es.js')
      chartComponentModule = await import('~dist/charts.js')
    }

    const { default: SybzComponents, createSvg } = componentModule
    const { default: SybzChartComponents } = chartComponentModule
    const svgIconConfig = createSvg(
      './assets/svg', // 指定本地 SVG 文件夹路径
    )

    ctx.app.config.globalProperties.$echarts = echarts // 全局使用
    // 将 sybz-components 下的公共函数赋值到全局
    Object.keys(utils).forEach((v) => {
      ctx.app.config.globalProperties[v] = utils[v]
    })
    ctx.app.component('OooSvg', svgIconConfig.Svg({}).component)
    ctx.app.component('OTip', OTip)
    ctx.app.component('ChangelogContent', ChangelogContent)
    ctx.app.component('ApiIntro', ApiIntro)
    ctx.app.component('DocBasicUsage', DocBasicUsage)
    ctx.app.component('OverviewDemo', OverviewDemo)
    // 注册ElementPlus
    ctx.app.use(ElementPlus, {
      locale, // 语言设置
    })
    // 全局注册基础组件
    const sybzInstallOptions = reactive({
      ...docThemeState,
      // theme:'shijingshan',
      themeColors: {
        // primary: 'blue',
        // accent: '#ec4899',
        // success: '#16a34a',
        // warning: '#d97706',
        // danger: '#dc2626',
        // info: '#64748b',
        // background: '#faf8ff',
        // backgroundSoft: '#f7f4ff',
        // cardBackground: '#ffffff',
        // fill: '#f3efff',
        // rowHover: '#f5f1ff',
        // text: '#241f31',
        // textRegular: '#574f68',
        // textMuted: '#8b829a',
        // divider: '#ded7eb',
        // headerBackground: '#f6f2ff',
        // controlBackground: '#ffffff',
      },
      dangerouslyUseHTMLString: true,
      // theme: 'shijingshan',
      // size: 'large',
      compTitleStyle: {
        // padding: '0 16px',
      },
      button: {
        size: 'small',
      },

      title: {
        // theme: 'chenghua',
      },
      inputNumber: {
        // size: 'small'
      },
      input: {
        // clearable: false,
      },
      tooltip: {
        // showAfter: 1500,
      },
      select: {},
    })
    watch(
      () => docThemeState.theme,
      (theme) => {
        sybzInstallOptions.theme = theme
      },
    )
    ctx.app.use(SybzComponents, sybzInstallOptions)
    ctx.app.use(SybzChartComponents)
    ctx.app.component('Demo', VPDemo)
    DefaultTheme.enhanceApp(ctx)
  },
}
