import { defineStore } from 'pinia'

interface CustomStyle {
  primaryColor: string
  bgColor: string
  textColor: string
}

interface StyleState {
  currentStyle: string
  customStyle: CustomStyle
  fontFamily: string
  layoutType: string
}

export const useStyleStore = defineStore('style', {
  state: (): StyleState => ({
    currentStyle: 'default',
    customStyle: {
      primaryColor: '#3b82f6',
      bgColor: '#f8fafc',
      textColor: '#1e293b'
    },
    fontFamily: 'system',
    layoutType: 'comfortable'
  }),

  getters: {
    getCurrentStyle: state => state.currentStyle,
    getCustomStyle: state => state.customStyle,
    getFontFamily: state => state.fontFamily,
    getLayoutType: state => state.layoutType
  },

  actions: {
    // 设置风格
    setStyle(styleId: string) {
      this.currentStyle = styleId
      this.applyStyle()
    },

    // 更新自定义风格
    updateCustomStyle(style: Partial<CustomStyle>) {
      this.customStyle = { ...this.customStyle, ...style }
      if (this.currentStyle === 'custom') {
        this.applyStyle()
      }
    },

    // 设置字体
    setFontFamily(font: string) {
      this.fontFamily = font
      this.applyFontFamily()
    },

    // 设置布局类型
    setLayoutType(layout: string) {
      this.layoutType = layout
      this.applyLayoutType()
    },

    // 应用风格
    applyStyle() {
      const root = document.documentElement

      switch (this.currentStyle) {
        case 'default':
          this.applyDefaultStyle(root)
          break
        case 'dark':
          this.applyDarkStyle(root)
          break
        case 'light':
          this.applyLightStyle(root)
          break
        case 'warm':
          this.applyWarmStyle(root)
          break
        case 'cool':
          this.applyCoolStyle(root)
          break
        case 'elegant':
          this.applyElegantStyle(root)
          break
        case 'custom':
          this.applyCustomStyle(root)
          break
      }
    },

    // 应用默认风格
    applyDefaultStyle(root: HTMLElement) {
      root.setAttribute('data-theme', 'default')
      root.style.setProperty('--primary-color', '#3b82f6')
      root.style.setProperty('--bg-color', '#f8fafc')
      root.style.setProperty('--text-color', '#1e293b')
      root.style.setProperty('--bg-color-page', '#f8fafc')
      root.style.setProperty('--bg-color-card', '#ffffff')
    },

    // 应用深色风格
    applyDarkStyle(root: HTMLElement) {
      root.setAttribute('data-theme', 'dark')
      root.style.setProperty('--primary-color', '#60a5fa')
      root.style.setProperty('--bg-color', '#1e293b')
      root.style.setProperty('--text-color', '#f1f5f9')
      root.style.setProperty('--bg-color-page', '#1e293b')
      root.style.setProperty('--bg-color-card', '#334155')
    },

    // 应用浅色风格
    applyLightStyle(root: HTMLElement) {
      root.setAttribute('data-theme', 'light')
      root.style.setProperty('--primary-color', '#2563eb')
      root.style.setProperty('--bg-color', '#ffffff')
      root.style.setProperty('--text-color', '#334155')
      root.style.setProperty('--bg-color-page', '#f1f5f9')
      root.style.setProperty('--bg-color-card', '#ffffff')
    },

    // 应用温暖风格
    applyWarmStyle(root: HTMLElement) {
      root.setAttribute('data-theme', 'warm')
      root.style.setProperty('--primary-color', '#f97316')
      root.style.setProperty('--bg-color', '#fff7ed')
      root.style.setProperty('--text-color', '#7c2d12')
      root.style.setProperty('--bg-color-page', '#fff7ed')
      root.style.setProperty('--bg-color-card', '#ffffff')
    },

    // 应用清凉风格
    applyCoolStyle(root: HTMLElement) {
      root.setAttribute('data-theme', 'cool')
      root.style.setProperty('--primary-color', '#06b6d4')
      root.style.setProperty('--bg-color', '#f0fdfa')
      root.style.setProperty('--text-color', '#0e7490')
      root.style.setProperty('--bg-color-page', '#f0fdfa')
      root.style.setProperty('--bg-color-card', '#ffffff')
    },

    // 应用优雅风格
    applyElegantStyle(root: HTMLElement) {
      root.setAttribute('data-theme', 'elegant')
      root.style.setProperty('--primary-color', '#8b5cf6')
      root.style.setProperty('--bg-color', '#faf5ff')
      root.style.setProperty('--text-color', '#5b21b6')
      root.style.setProperty('--bg-color-page', '#faf5ff')
      root.style.setProperty('--bg-color-card', '#ffffff')
    },

    // 应用自定义风格
    applyCustomStyle(root: HTMLElement) {
      root.setAttribute('data-theme', 'custom')
      root.style.setProperty('--primary-color', this.customStyle.primaryColor)
      root.style.setProperty('--bg-color', this.customStyle.bgColor)
      root.style.setProperty('--text-color', this.customStyle.textColor)
      root.style.setProperty('--bg-color-page', this.customStyle.bgColor)
      root.style.setProperty(
        '--bg-color-card',
        this.customStyle.bgColor === '#ffffff' ? '#ffffff' : '#ffffff'
      )
    },

    // 应用字体
    applyFontFamily() {
      const root = document.documentElement
      let fontFamilyValue = ''

      switch (this.fontFamily) {
        case 'system':
          fontFamilyValue =
            '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Roboto, "Helvetica Neue", Arial, sans-serif'
          break
        case 'inter':
          fontFamilyValue =
            '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Roboto, "Helvetica Neue", Arial, sans-serif'
          break
        case 'roboto':
          fontFamilyValue =
            '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
          break
        case 'noto-sans':
          fontFamilyValue =
            '"Noto Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
          break
        case 'noto-sans-sc':
          fontFamilyValue =
            '"Noto Sans SC", -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", Arial, sans-serif'
          break
        case 'microsoft-yahei':
          fontFamilyValue =
            '"Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", Arial, sans-serif'
          break
        case 'pingfang-sc':
          fontFamilyValue =
            '"PingFang SC", -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", Arial, sans-serif'
          break
        default:
          fontFamilyValue = this.fontFamily
      }

      root.style.setProperty('--font-family', fontFamilyValue)
    },

    // 应用布局类型
    applyLayoutType() {
      const root = document.documentElement

      switch (this.layoutType) {
        case 'compact':
          root.style.setProperty('--spacing-base', '4px')
          root.style.setProperty('--content-padding', '16px')
          break
        case 'comfortable':
          root.style.setProperty('--spacing-base', '4px')
          root.style.setProperty('--content-padding', '24px')
          break
        case 'spacious':
          root.style.setProperty('--spacing-base', '6px')
          root.style.setProperty('--content-padding', '32px')
          break
      }
    },

    // 初始化风格
    initStyle() {
      this.applyStyle()
      this.applyFontFamily()
      this.applyLayoutType()
    }
  },

  // 持久化存储
  persist: {
    key: 'style-settings',
    paths: ['currentStyle', 'customStyle', 'fontFamily', 'layoutType']
  }
})
