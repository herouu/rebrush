export interface CatalogItem {
  slug: string,
  en: string,
  zh: string,
}

export interface CatalogGroup {
  en: string,
  zh: string,
  items: CatalogItem[],
}

export const guideCatalog: CatalogItem[] = [
  {
    slug: 'installation',
    en: 'Installation',
    zh: '安装',
  },
  {
    slug: 'usage',
    en: 'Usage',
    zh: '使用',
  },
  {
    slug: 'ai',
    en: 'AI Friendly',
    zh: 'AI 友好',
  },
  {
    slug: 'theme',
    en: 'Theme',
    zh: '主题',
  },
  {
    slug: 'specs',
    en: 'Specs',
    zh: '规范',
  },
  {
    slug: 'diagram',
    en: 'Diagram',
    zh: '图表',
  },
]

export const componentCatalog: CatalogGroup[] = [
  {
    en: 'Basic',
    zh: '基础',
    items: [
      {
        slug: 'box',
        en: 'Box',
        zh: '盒子',
      },
      {
        slug: 'button',
        en: 'Button',
        zh: '按钮',
      },
      {
        slug: 'col',
        en: 'Col',
        zh: '列',
      },
      {
        slug: 'container',
        en: 'Layout Container',
        zh: '布局容器',
      },
      {
        slug: 'details',
        en: 'Details',
        zh: '详情折叠',
      },
      {
        slug: 'divider',
        en: 'Divider',
        zh: '分割线',
      },
      {
        slug: 'graphics',
        en: 'Graphics',
        zh: '图形',
      },
      {
        slug: 'grid-guide',
        en: 'Grid Guide',
        zh: '辅助线',
      },
      {
        slug: 'icon',
        en: 'Icon',
        zh: '图标',
      },
      {
        slug: 'link',
        en: 'Link',
        zh: '链接',
      },
      {
        slug: 'picture',
        en: 'Picture',
        zh: '图片绘制',
      },
      {
        slug: 'row',
        en: 'Row',
        zh: '行',
      },
      {
        slug: 'scope',
        en: 'Scope',
        zh: '作用域',
      },
      {
        slug: 'scrollbar',
        en: 'Scrollbar',
        zh: '滚动条',
      },
      {
        slug: 'space',
        en: 'Space',
        zh: '间距',
      },
      {
        slug: 'splitter',
        en: 'Splitter',
        zh: '分隔面板',
      },
      {
        slug: 'text',
        en: 'Text',
        zh: '文本',
      },
      {
        slug: 'typography',
        en: 'Typography',
        zh: '排版',
      },
    ],
  },
  {
    en: 'Configuration',
    zh: '配置',
    items: [
      {
        slug: 'config-provider',
        en: 'Config Provider',
        zh: '全局配置',
      },
      {
        slug: 'theme-provider',
        en: 'Theme Provider',
        zh: '主题提供者',
      },
    ],
  },
  {
    en: 'Form',
    zh: '表单',
    items: [
      {
        slug: 'autocomplete',
        en: 'Autocomplete',
        zh: '自动补全',
      },
      {
        slug: 'cascader',
        en: 'Cascader',
        zh: '级联选择器',
      },
      {
        slug: 'checkbox',
        en: 'Checkbox',
        zh: '复选框',
      },
      {
        slug: 'checkbox-button',
        en: 'Checkbox Button',
        zh: '复选框按钮',
      },
      {
        slug: 'color-picker',
        en: 'Color Picker',
        zh: '颜色选择器',
      },
      {
        slug: 'color-picker-panel',
        en: 'Color Picker Panel',
        zh: '颜色选择面板',
      },
      {
        slug: 'date-picker',
        en: 'Date Picker',
        zh: '日期选择器',
      },
      {
        slug: 'date-picker-panel',
        en: 'Date Picker Panel',
        zh: '日期选择面板',
      },
      {
        slug: 'date-time-picker',
        en: 'Date Time Picker',
        zh: '日期时间选择器',
      },
      {
        slug: 'form',
        en: 'Form',
        zh: '表单',
      },
      {
        slug: 'input',
        en: 'Input',
        zh: '输入框',
      },
      {
        slug: 'input-number',
        en: 'Input Number',
        zh: '数字输入框',
      },
      {
        slug: 'input-otp',
        en: 'Input OTP',
        zh: '一次性密码输入框',
      },
      {
        slug: 'input-tag',
        en: 'Input Tag',
        zh: '标签输入框',
      },
      {
        slug: 'mention',
        en: 'Mention',
        zh: '提及',
      },
      {
        slug: 'radio',
        en: 'Radio',
        zh: '单选框',
      },
      {
        slug: 'radio-button',
        en: 'Radio Button',
        zh: '单选按钮',
      },
      {
        slug: 'rate',
        en: 'Rate',
        zh: '评分',
      },
      {
        slug: 'segmented',
        en: 'Segmented',
        zh: '分段控制器',
      },
      {
        slug: 'select',
        en: 'Select',
        zh: '选择器',
      },
      {
        slug: 'select-option',
        en: 'Select Option',
        zh: '选择选项',
      },
      {
        slug: 'select-option-group',
        en: 'Select Option Group',
        zh: '选择选项组',
      },
      {
        slug: 'select-v2',
        en: 'Virtualized Select',
        zh: '虚拟化选择器',
      },
      {
        slug: 'slider',
        en: 'Slider',
        zh: '滑块',
      },
      {
        slug: 'switch',
        en: 'Switch',
        zh: '开关',
      },
      {
        slug: 'time-picker',
        en: 'Time Picker',
        zh: '时间选择器',
      },
      {
        slug: 'time-select',
        en: 'Time Select',
        zh: '时间选择',
      },
      {
        slug: 'transfer',
        en: 'Transfer',
        zh: '穿梭框',
      },
      {
        slug: 'tree-select',
        en: 'Tree Select',
        zh: '树形选择器',
      },
      {
        slug: 'upload',
        en: 'Upload',
        zh: '上传',
      },
    ],
  },
  {
    en: 'Data',
    zh: '数据',
    items: [
      {
        slug: 'avatar',
        en: 'Avatar',
        zh: '头像',
      },
      {
        slug: 'badge',
        en: 'Badge',
        zh: '徽标',
      },
      {
        slug: 'calendar',
        en: 'Calendar',
        zh: '日历',
      },
      {
        slug: 'card',
        en: 'Card',
        zh: '卡片',
      },
      {
        slug: 'carousel',
        en: 'Carousel',
        zh: '走马灯',
      },
      {
        slug: 'check-tag',
        en: 'Check Tag',
        zh: '可选标签',
      },
      {
        slug: 'collapse',
        en: 'Collapse',
        zh: '折叠面板',
      },
      {
        slug: 'descriptions',
        en: 'Descriptions',
        zh: '描述列表',
      },
      {
        slug: 'empty',
        en: 'Empty',
        zh: '空状态',
      },
      {
        slug: 'image',
        en: 'Image',
        zh: '图片',
      },
      {
        slug: 'infinite-scroll',
        en: 'Infinite Scroll',
        zh: '无限滚动',
      },
      {
        slug: 'keyboard',
        en: 'Keyboard',
        zh: '键盘按键',
      },
      {
        slug: 'list',
        en: 'List',
        zh: '列表',
      },
      {
        slug: 'pagination',
        en: 'Pagination',
        zh: '分页',
      },
      {
        slug: 'progress',
        en: 'Progress',
        zh: '进度条',
      },
      {
        slug: 'qr-code',
        en: 'QR Code',
        zh: '二维码',
      },
      {
        slug: 'result',
        en: 'Result',
        zh: '结果',
      },
      {
        slug: 'skeleton',
        en: 'Skeleton',
        zh: '骨架屏',
      },
      {
        slug: 'statistic',
        en: 'Statistic',
        zh: '统计数值',
      },
      {
        slug: 'countdown',
        en: 'Countdown',
        zh: '倒计时',
      },
      {
        slug: 'table',
        en: 'Table',
        zh: '表格',
      },
      {
        slug: 'table-v2',
        en: 'Virtualized Table',
        zh: '虚拟化表格',
      },
      {
        slug: 'tag',
        en: 'Tag',
        zh: '标签',
      },
      {
        slug: 'timeline',
        en: 'Timeline',
        zh: '时间线',
      },
      {
        slug: 'tree',
        en: 'Tree',
        zh: '树形控件',
      },
      {
        slug: 'tree-v2',
        en: 'Virtualized Tree',
        zh: '虚拟化树',
      },
      {
        slug: 'watermark',
        en: 'Watermark',
        zh: '水印',
      },
    ],
  },
  {
    en: 'Navigation',
    zh: '导航',
    items: [
      {
        slug: 'affix',
        en: 'Affix',
        zh: '固钉',
      },
      {
        slug: 'anchor',
        en: 'Anchor',
        zh: '锚点',
      },
      {
        slug: 'backtop',
        en: 'Backtop',
        zh: '回到顶部',
      },
      {
        slug: 'breadcrumb',
        en: 'Breadcrumb',
        zh: '面包屑',
      },
      {
        slug: 'dropdown',
        en: 'Dropdown',
        zh: '下拉菜单',
      },
      {
        slug: 'menu',
        en: 'Menu',
        zh: '菜单',
      },
      {
        slug: 'page-header',
        en: 'Page Header',
        zh: '页头',
      },
      {
        slug: 'steps',
        en: 'Steps',
        zh: '步骤条',
      },
      {
        slug: 'tabs',
        en: 'Tabs',
        zh: '标签页',
      },
    ],
  },
  {
    en: 'Feedback',
    zh: '反馈',
    items: [
      {
        slug: 'alert',
        en: 'Alert',
        zh: '警告提示',
      },
      {
        slug: 'confirm',
        en: 'Confirm',
        zh: '确认框',
      },
      {
        slug: 'dialog',
        en: 'Dialog',
        zh: '对话框',
      },
      {
        slug: 'drawer',
        en: 'Drawer',
        zh: '抽屉',
      },
      {
        slug: 'loading',
        en: 'Loading',
        zh: '加载',
      },
      {
        slug: 'mark',
        en: 'Mark',
        zh: '标记',
      },
      {
        slug: 'notification',
        en: 'Notification',
        zh: '通知',
      },
      {
        slug: 'popconfirm',
        en: 'Popconfirm',
        zh: '气泡确认框',
      },
      {
        slug: 'popover',
        en: 'Popover',
        zh: '气泡卡片',
      },
      {
        slug: 'toast',
        en: 'Toast',
        zh: '消息提示',
      },
      {
        slug: 'tooltip',
        en: 'Tooltip',
        zh: '文字提示',
      },
      {
        slug: 'tour',
        en: 'Tour',
        zh: '漫游式引导',
      },
    ],
  },
]

export function createSidebar(locale: 'zh' | 'en') {
  const prefix = locale === 'en' ? '/en' : ''
  return [
    {
      text: locale === 'en' ? 'Guide' : '指南',
      items: guideCatalog.map(item => ({
        text: item[locale],
        link: `${prefix}/guide/${item.slug}`,
      })),
    },
    {
      text: locale === 'en' ? 'Components' : '组件',
      items: componentCatalog.map(group => ({
        text: group[locale],
        items: group.items.map(item => ({
          text: item[locale],
          link: `${prefix}/components/${item.slug}`,
        })),
      })),
    },
  ]
}

export function createNav(locale: 'zh' | 'en') {
  const prefix = locale === 'en' ? '/en' : ''
  return [
    {
      text: locale === 'en' ? 'Guide' : '指南',
      link: `${prefix}/guide/installation`,
      activeMatch: `^${prefix}/guide/`,
    },
    {
      text: locale === 'en' ? 'Components' : '组件',
      link: `${prefix}/components/button`,
      activeMatch: `^${prefix}/components/`,
    },
  ]
}
