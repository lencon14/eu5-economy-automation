import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import './custom.css'
import LangStrip from './components/LangStrip.vue'
import ZoomShot from './components/ZoomShot.vue'
import ShotShowcase from './components/ShotShowcase.vue'
import TemplateCards from './components/TemplateCards.vue'
import SystemMatrix from './components/SystemMatrix.vue'
import FlowChart from './components/FlowChart.vue'
import FlowChartOps from './components/FlowChartOps.vue'
import SectionJump from './components/SectionJump.vue'

const theme: Theme = {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(SectionJump),
    })
  },
  enhanceApp({ app }) {
    app.component('LangStrip', LangStrip)
    app.component('ZoomShot', ZoomShot)
    app.component('ShotShowcase', ShotShowcase)
    app.component('TemplateCards', TemplateCards)
    app.component('SystemMatrix', SystemMatrix)
    app.component('FlowChart', FlowChart)
    app.component('FlowChartOps', FlowChartOps)
    app.component('SectionJump', SectionJump)
  },
}

export default theme
