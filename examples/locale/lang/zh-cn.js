export default {
  global: {
    code: {
      show: '显示代码',
      hide: '隐藏代码'
    },
    attr: {
      prop: '参数',
      desc: '说明',
      type: '类型',
      values: '可选值',
      default: '默认值'
    },
    event: {
      name: '事件名',
      desc: '说明',
      params: '回调参数'
    },
    slot: {
      name: '插槽名',
      desc: '说明'
    },
    method: {
      name: '方法名',
      desc: '说明'
    },
    404: {
      home: '回到首页'
    },
    menu: {
      text: '菜单'
    },
    token: {
      name: '变量',
      value: '默认值'
    },
    browser: {
      name: '浏览器',
      version: '最低版本'
    }
  },
  layout: {
    lang: 'Switch to English',
    menu: {
      changelog: '更新日志',
      'getting-started': '快速上手',
      general: '通用组件',
      icon: 'Icon 图标',
      button: 'Button 按钮',
      link: 'Link 链接',
      navigation: '导航组件',
      menu: 'Menu 导航菜单',
      tabs: 'Tabs 标签页',
      dropdown: 'Dropdown 下拉菜单',
      pagination: 'Pagination 分页',
      'data-entry': '数据录入',
      radio: 'Radio 单选框',
      checkbox: 'Checkbox 多选框',
      input: 'Input 输入框',
      textarea: 'Textarea 输入框',
      select: 'Select 选择器',
      switch: 'Switch 开关',
      slider: 'Slider 滑动输入条',
      form: 'Form 表单',
      'data-display': '数据展示',
      table: 'Table 表格',
      progress: 'Progress 进度条',
      badge: 'Badge 徽标',
      card: 'Card 卡片',
      collapse: 'Collapse 折叠面板',
      feedback: '交互反馈',
      tooltip: 'Tooltip 文字提示',
      message: 'Message 消息提示',
      modal: 'Modal 对话框',
      confirm: 'Confirm 确认框',
      drawer: 'Drawer 抽屉',
      wipe: 'Wipe 扫屏转场',
      'now-loading': 'NowLoading 加载动画',
      bangboo: 'Bangboo 邦布',
      fairy: 'Fairy',
      other: '其他组件',
      scrollbar: 'Scrollbar 滚动视图',
      backtop: 'Backtop 回到顶部',
      pattern: 'Pattern 图案',
      marquee: 'Marquee 跑马灯',
      guide: '指南',
      usage: '按需引入和类型',
      theming: '主题',
      nuxt: '在 Nuxt 中使用',
      browser: '浏览器支持',
      ai: 'AI'
    },
    float: {
      italic: '全局斜体',
      bold: '全局粗体'
    }
  },
  'getting-started': {
    title: '快速上手',
    brief: 'zui 是一套仿 <i><b>绝区零</b></i> 界面的 Vue 3 组件库，fork 自 <a href="https://github.com/ChrisChan13/zenless-ui" target="_blank" rel="noopener">ChrisChan13/zenless-ui</a>，尺寸、颜色和动画按游戏客户端的实测值重做。',
    install: '安装',
    'install-desc': '通过 npm 安装，需要 Vue 3.5 及以上版本：',
    'css-desc': '组件的样式按<code>border-box</code>计算尺寸，页面需要有以下全局样式：',
    import: '引入 zui',
    'import-desc': '在<code>main.js</code>中注册组件并引入样式：',
    config: '全局配置',
    'config-desc': `引入时可以传入全局配置对象，目前支持<code>isBold</code>与<code>isItalic</code>字段。<code>isBold</code>设置组件是否使用粗体，<code>isItalic</code>设置组件是否使用斜体（仅部分组件适用）：`,
    'config-part': `<code>isBold</code>和<code>isItalic</code>也可以在运行时修改：`,
    i18n: '国际化',
    'i18n-desc': '组件默认使用中文。使用其他语言时，按以下方式配置：',
    notes: '说明',
    'notes-desc': `<ul>
  <li>各组件之间的部分动画通过<code>requestAnimationFrame</code>和<code>document.getAnimations</code>同步进度</li>
  <li><code>packages/theme/assets/</code>中的贴图取自绝区零客户端，<code>impact.woff2</code>为 Impact 字体的子集，均不在 MIT 许可范围内</li>
  <li>问题和建议请提交到 <a href="https://github.com/KawaYiLab/zui/issues" target="_blank" rel="noopener">GitHub Issues</a></li>
</ul>`
  },

  component: {
    icon : {
      title: 'Icon 图标',
      usage: '使用方法',
      'usage-desc': `直接通过设置类名为<code>z-icon-iconName</code>，或使用<code>z-icon</code>组件。例如：`,
      tips: 'Tips',
      'tips-desc': `你可以引入自己准备的图标字体，将图标字体类名替换<code>z-icon-</code>作为类名的前缀，从而达到拓展图标库图标的效果。`,
      icons: '图标集合'
    },
    button: {
      title: 'Button 按钮',
      usage: '使用方法',
      default: '默认按钮',
      primary: '主要按钮',
      success: '成功按钮',
      info: '信息按钮',
      warning: '警告按钮',
      danger: '危险按钮',
      plain: '朴素按钮',
      hollow: '镂空按钮',
      ether: '以太按钮',
      fire: '火系按钮',
      electric: '电系按钮',
      ice: '冰系按钮',
      physical: '物理按钮',
      highlight: '醒目按钮',
      disabled: '禁用状态',
      icon: '图标按钮',
      loading: '加载中',
      size: '不同尺寸',
      extra: '超大按钮',
      large: '大型按钮',
      small: '小型按钮',
      mini: '超小按钮'
    },
    link: {
      title: 'Link 文字链接',
      usage: '基础用法',
      default: '默认链接',
      primary: '主要链接',
      success: '成功链接',
      info: '信息链接',
      warning: '警告链接',
      danger: '危险链接',
      plain: '朴素链接',
      hollow: '镂空链接',
      ether: '以太链接',
      fire: '火系链接',
      electric: '电系链接',
      ice: '冰系链接',
      physical: '物理链接',
      highlight: '醒目链接',
      disabled: '禁用状态',
      underline: '下划线',
      'without-underline': '无下划线',
      'with-underline': '有下划线',
      icon: '图标',
      confirm: '确认',
      cancel: '取消'
    },
    menu: {
      title: 'Menu 导航菜单',
      usage: '基础用法',
      graphics: '画面',
      input: '输入',
      sound: '声音',
      language: '语言'
    },
    tabs: {
      title: 'Tabs 标签页',
      usage: '基础用法',
      'tab-1': '基础',
      'tab-2': '技能',
      'tab-3': '装备',
      custom: '自定义标签页',
      disabled: '禁用标签页'
    },
    dropdown: {
      title: 'Dropdown 下拉菜单',
      usage: '基础用法',
      button: '下拉菜单',
      'act-1': '等级 Lv.30',
      'act-2': '等级 Lv.40',
      'act-3': '等级 Lv.50',
      'act-4': '等级 Lv.60',
      click: '点击触发',
      hiding: '菜单隐藏方式',
      size: '不同尺寸',
      extra: '超大菜单',
      large: '大型菜单',
      default: '默认菜单',
      small: '小型菜单',
      mini: '超小菜单'
    },
    pagination: {
      title: 'Pagination 分页',
      usage: '基础用法',
      minimal: '极简模式'
    },
    radio: {
      title: 'Radio 单选框',
      usage: '基础用法',
      'opt-1': '备选项',
      'opt-2': '备选项',
      'opt-3': '备选项',
      disabled: '禁用状态',
      group: '单选框组',
      size: '不同尺寸',
      extra: '超大选项',
      large: '大型选项',
      default: '默认选项',
      small: '小型选项',
      mini: '超小选项',
      button: '按钮样式'
    },
    checkbox: {
      title: 'Checkbox 多选框',
      usage: '基础用法',
      'opt-1': '备选项',
      'opt-2': '备选项',
      'opt-3': '备选项',
      disabled: '禁用状态',
      group: '多选框组',
      limit: '可选项目数量限制',
      size: '不同尺寸',
      indeterminate: '半选状态',
      all: '全选',
      extra: '超大选项',
      large: '大型选项',
      default: '默认选项',
      small: '小型选项',
      mini: '超小选项',
      button: '按钮样式'
    },
    input: {
      title: 'Input 输入框',
      usage: '基础用法',
      placeholder: '请输入',
      disabled: '禁用状态',
      clearable: '可清空',
      password: '密码框',
      'pwd-placeholder': '请输入密码',
      mixed: '前缀和后缀',
      combined: '复合输入框',
      'combined-code': '验证码',
      'combined-send': '发送',
      size: '不同尺寸'
    },
    textarea: {
      title: 'Textarea 输入框',
      usage: '基础用法',
      placeholder: '请输入',
      disabled: '禁用状态',
      rows: '设置行数',
      'auto-size': '自适应高度'
    },
    select: {
      title: 'Select 选择器',
      usage: '基础用法',
      placeholder: '请选择',
      'opt-1': '等级 Lv.30',
      'opt-2': '等级 Lv.40',
      'opt-3': '等级 Lv.50',
      'opt-4': '等级 Lv.60',
      disabled: '禁用状态',
      clearable: '可清空',
      filterable: '可搜索',
      'filterable-desc': '展开后直接打字，会跳到以这些字开头的选项。加上<code>filterable</code>后，展开时输入框可以输入，按选项文字筛选（包含即匹配，不分大小写），方向键移动、回车选中。',
      custom: '自定义模板',
      size: '不同尺寸'
    },
    switch: {
      title: 'Switch 开关',
      usage: '基础用法',
      disabled: '禁用状态'
    },
    slider: {
      title: 'Slider 滑动输入条',
      usage: '基础用法',
      tooltip: '显示 Tooltip',
      disabled: '禁用状态',
      'show-value': '显示数值'
    },
    form: {
      title: 'Form 表单',
      usage: '基础用法',
      align: '标签位置',
      left: '左对齐',
      right: '右对齐',
      top: '顶部',
      message: '提示与错误',
      inline: '行内表单',
      nickname: '昵称',
      zone: '默认分区',
      'zone-filter': '分区',
      'zone-all': '全部',
      'zone-water': '灌水',
      'zone-guide': '攻略',
      public: '公开个人主页',
      notify: '消息提醒',
      'notify-all': '全部',
      'notify-mention': '仅 @我',
      email: '邮箱',
      password: '新密码',
      confirm: '确认密码',
      'password-hint': '至少 8 位，包含字母和数字',
      'confirm-error': '两次输入的密码不一致',
      code: '验证码',
      send: '发送',
      keyword: '关键词',
      search: '搜索'
    },
    table: {
      title: 'Table 表格',
      usage: '基础用法',
      sticky: '表头吸顶',
      'max-height': '固定表头',
      'col-type': '信号类型',
      'col-name': '信号列表',
      'col-from': '频段类型',
      'col-date': '调频时间',
      data: [{
        type: '代理人',
        name: '艾莲',
        color: '#ffb500',
        from: '独家频段',
        date: '2024-07-09 20:13:29'
      }, {
        type: '代理人',
        name: '妮可',
        color: '#e900ff',
        from: '独家频段',
        date: '2024-07-09 20:13:29'
      }, {
        type: '音擎',
        name: '「月相」-晦',
        from: '独家频段',
        date: '2024-07-09 20:13:29'
      }, {
        type: '音擎',
        name: '「电磁暴」-叁式',
        from: '独家频段',
        date: '2024-07-09 20:13:29'
      }, {
        type: '音擎',
        name: '「湍流」-斧型',
        from: '独家频段',
        date: '2024-07-09 20:13:29'
      }]
    },
    progress: {
      title: 'Progress 进度条',
      usage: '基础用法',
      circle: '进度圈',
      arrow: '任务箭头'
    },
    badge: {
      title: 'Badge 徽标',
      usage: '基础用法',
      type: '类型',
      mail: '邮件',
      task: '委托',
      shop: '商店',
      default: '默认徽标',
      primary: '主要徽标',
      success: '成功徽标',
      info: '信息徽标',
      warning: '警告徽标',
      plain: '朴素徽标',
      hollow: '镂空徽标',
      ether: '以太徽标',
      fire: '火系徽标',
      electric: '电系徽标',
      ice: '冰系徽标',
      physical: '物理徽标',
      highlight: '醒目徽标',
      dot: '提示红点',
      new: '新内容角标'
    },
    card: {
      title: 'Card 卡片',
      usage: '基础用法',
      'demo-title': '[ 情报 ] Zenless UI 发布',
      'demo-content': '今天是 2024 年 10 月 30 日，Zenless UI v1.0 正式发布！',
      custom: '追加内容',
      views: '浏览',
      likes: '点赞',
      comments: '评论',
    },
    collapse: {
      title: 'Collapse 折叠面板',
      usage: '基础用法',
      'data-1': [{
        title: '额外能力：风暴潮',
        content: '队伍中存在与自身属性或阵营相同的角色时触发'
      }, {
        title: '额外能力：优雅猎群',
        content: '队伍中存在与自身属性或阵营相同的角色时触发'
      }, {
        title: '额外能力：优雅舞会',
        content: '队伍中存在与自身属性或阵营相同的角色时触发'
      }],
      'data-2': [{
        title: '录像店等级 1',
        content: '经营状况：小众门店 —— 默默无闻的街区录像店，没有多少额外的营业收益。'
      }, {
        title: '录像店等级 2',
        content: '经营状况：引人瞩目 —— 偶尔有新客人被吸引至此，目常收入能覆盖店铺经营成本。'
      }, {
        title: '录像店等级 3',
        content: '经营状况：略有名气 -- 有了不少定期前来的熟客，店铺在维持周转之外还有结余。'
      }, {
        title: '录像店等级 4',
        content: '经营状况：广受追捧 —— 有不少老顾客会将这里推荐给朋友，店铺目常收入稳赚不赔。'
      }, {
        title: '录像店等级 5',
        content: `经营状况：区域扬名 —— 附近有口皆碑的独特店铺，每日经营收入已经相当可观。`
      }, {
        title: '录像店等级 6',
        content: `经营状况：当红店铺 —— 店铺的名号在附近街区甚广，每天都有大量资金进账。`
      }],
      plain: '朴素面板',
      accordion: '手风琴效果',
      icon: '带图标',
      custom: '自定义面板标题',
      disabled: '面板禁用效果'
    },
    tooltip: {
      title: 'Tooltip 文字提示',
      usage: '基础用法',
      'bl-text': 'bottom-left 文字提示内容',
      bl: '下左',
      'bottom-text': 'bottom 文字提示内容',
      bottom: '下方',
      'br-text': 'bottom-right 文字提示内容',
      br: '下右',
      'rt-text': 'right-top 文字提示内容',
      rt: '右上',
      'right-text': 'right 文字提示内容',
      right: '右方',
      'rb-text': 'right-bottom 文字提示内容',
      rb: '右下',
      'lt-text': 'left-top 文字提示内容',
      lt: '左上',
      'left-text': 'left 文字提示内容',
      left: '左方',
      'lb-text': 'left-bottom 文字提示内容',
      lb: '左下',
      'tl-text': 'top-left 文字提示内容',
      tl: '上左',
      'top-text': 'top 文字提示内容',
      top: '上方',
      'tr-text': 'top-right 文字提示内容',
      tr: '上右',
      disabled: '禁用状态',
      prompt: '文字提示内容',
      'disabled-button': '禁用 Tooltip',
      custom: '自定义内容',
      'custom-button': '自定义 Tooltip'
    },
    message: {
      title: 'Message 消息提示',
      usage: '基础用法',
      show: '打开 Message',
      type: '不同状态',
      success: '成功 Message',
      warning: '警告 Message',
      error: '错误 Message',
      import: '引用方式',
      'import-desc': `此时调用方法为<code>message(options)</code>。其中 options 可以为 string，将视为仅传入 options.message。同时也为每个 type 定义了各自的方法，如<code>message.success(options)</code>。`,
      text: '这是一条消息提示',
      'success-text': '恭喜，这是一条成功消息',
      'warning-text': '提示，这是一条警告消息',
      'error-text': '抱歉，这是一条错误消息'
    },
    confirm: {
      title: 'Confirm 确认框',
      usage: '基础用法',
      open: '打开确认框',
      'basic-title': '是否离开当前页面？',
      'basic-text': '尚未保存的内容将会丢失',
      confirmed: '已确认',
      cancelled: '已取消',
      dialog: '弹窗样式',
      'dialog-title': '离开当前页面',
      'dialog-text': '尚未保存的内容将会丢失。\n已上传的图片会保留在草稿箱，可以稍后继续编辑。',
      alert: '单按钮',
      'alert-text': '当前操作请求过于频繁，请稍后再试',
      danger: '危险操作',
      'danger-title': '确认注销账号？',
      'danger-text': '注销后账号及所有数据将被永久删除，无法恢复',
      'danger-ok': '确认注销',
      checkbox: '勾选项',
      'check-title': '编队提醒',
      'check-text': '当前编队还有空位，建议补满后再出战。',
      'check-label': '不再提醒',
      import: '引用方式',
      'import-desc': '调用 <code>confirm(options)</code> 返回 Promise：点确认得到 <code>true</code>；点取消、关闭键、遮罩或按 Esc 得到 <code>false</code>。options 为 string 时视为只传入 options.message。确认框可以叠在别的弹窗上面。'
    },
    wipe: {
      title: 'Wipe 扫屏转场',
      usage: '基础用法',
      play: '播放转场',
      color: '颜色',
      red: '红',
      blue: '蓝',
      green: '绿',
      purple: '紫',
      covered: '盖满时切换内容',
      next: '下一页',
      page: '页码',
      import: '引用方式',
      'import-desc': '调用 <code>wipe(options)</code> 返回 Promise，揭开后完成。整屏盖满时调用 <code>onCovered</code>，它返回的 Promise 完成后才揭开；<code>onCovered</code> 出错时照常揭开，之后 Promise 以这个错误失败。options 为 string 时视为只传入 options.text。系统开启减弱动效时改为淡入淡出。'
    },
    modal: {
      title: 'Modal 对话框',
      usage: '基础用法',
      open: '打开 Modal',
      'modal-title': '提示',
      'modal-text': '这是一段信息',
      'form-title': '编辑资料',
      nickname: '昵称',
      'nickname-placeholder': '最多 16 个字',
      signature: '签名',
      'signature-placeholder': '介绍一下自己',
      saved: '已保存：',
      fullscreen: '全屏模式'
    },
    drawer: {
      title: 'Drawer 对话框',
      usage: '基础用法',
      open: '打开 Drawer',
      'drawer-title': '提示',
      'drawer-text': '这是一段信息',
      fullscreen: '全屏模式'
    },
    scrollbar: {
      title: 'Scrollbar 滚动视图',
      usage: '基础用法'
    },
    backtop: {
      title: 'Backtop 回到顶部',
      usage: '基础用法',
      'usage-desc': '查看屏幕最右下角按钮'
    },
    pattern: {
      title: 'Pattern 图案',
      usage: '基础用法'
    },
    marquee: {
      title: 'Marquee 跑马灯',
      usage: '基础用法',
      pause: '暂停滚动'
    },
    bangboo: {
      title: 'Bangboo 邦布',
      usage: '基础用法',
      size: '不同尺寸',
      color: '浅色底',
      speed: '不同速度'
    },
    'now-loading': {
      title: 'NowLoading 加载动画',
      usage: '基础用法',
      text: '单文字'
    },
    fairy: {
      title: 'Fairy',
      usage: '基础用法',
      state: '表情',
      switch: '切换表情',
      size: '尺寸',
      simple: '简洁样式',
      interactive: '互动'
    }
  },
  attribute: {
    icon: {
      name: '图标名称，省略“z-icon-”前缀',
      size: '图标大小，number 类型默认使用 px 单位',
      color: '图标颜色'
    },
    button: {
      size: '尺寸',
      type: '类型',
      icon: '按钮图标',
      loading: '加载中状态',
      disabled: '禁用状态',
      plain: '朴素按钮',
      round: '圆角按钮',
      circle: '圆形按钮',
      hollow: '镂空按钮',
      highlight: '醒目按钮',
      'native-type': '原生 type 属性'
    },
    link: {
      type: '类型',
      highlight: '醒目链接',
      underline: '下划线',
      disabled: '禁用链接',
      href: '原生 href 属性',
      icon: '链接图标'
    },
    menu: {
      'v-model': '绑定值，选中的 menu-item 的 name 的值',
      align: '菜单项文字的对齐方式（默认居中，同游戏设置页）'
    },
    'menu-item': {
      name: '唯一标识',
      title: '菜单项标题',
      disabled: '禁用状态',
      icon: '菜单项图标'
    },
    tabs: {
      'v-model': '绑定值，选中的 tab-panel 的 name 的值',
      placement: '标签的位置'
    },
    'tab-panel': {
      label: '选项卡标题',
      name: '唯一标识',
      disabled: '禁用状态',
      lazy: '延迟渲染，即选中时再渲染对应选项卡内容'
    },
    dropdown: {
      trigger: '触发下拉的行为',
      size: '菜单尺寸',
      'hide-on-command': '是否在点击菜单项后隐藏菜单',
      align: '面板与触发器对齐的一侧',
      direction: '面板展开方向；auto 时根据可用空间决定',
      'max-height': '面板最大高度，数字按 px 计算，超出后在面板内滚动',
      eager: '首次展开前就渲染面板（处于隐藏状态）',
      'popup-role': '面板的无障碍角色',
      disabled: '禁用状态，禁用后不会展开',
      'virtual-focus': '焦点留在触发器上，方向键只标出当前项，回车选中。用于可以输入的触发器，如 ZSelect 的搜索模式'
    },
    'dropdown-item': {
      command: '指令',
      disabled: '是否禁用',
      active: '单选菜单中的当前选中项，以 menuitemradio 角色提供给读屏软件'
    },
    pagination: {
      'v-model': '当前页',
      'page-size': '页大小',
      total: '总条目数',
      'prev-text': '上一页文字',
      'next-text': '下一页文字',
      minimal: '极简内容'
    },
    radio: {
      'v-model': '绑定值，选中的 radio 的 value',
      value: 'radio input 的 value',
      disabled: '禁用状态',
      size: '尺寸',
      name: '原生 name 属性',
      label: '未使用默认插槽时显示的文字'
    },
    'radio-group': {
      'v-model': '绑定值，选中的 radio 的 value',
      disabled: '禁用状态',
      size: '尺寸',
      direction: '排列方向',
      gap: '子项间距，数字按 px 计算'
    },
    checkbox: {
      'v-model': '绑定值，选中的 checkbox 的 value',
      value: 'checkbox input 的 value',
      disabled: '禁用状态',
      size: '尺寸',
      name: '原生 name 属性',
      indeterminate: '半选状态',
      label: '不用默认插槽时显示的文字'
    },
    'checkbox-group': {
      'v-model': '绑定值，选中的 checkbox 的 value',
      disabled: '禁用状态',
      size: '尺寸',
      min: '可选数量最小值',
      max: '可选数量最大值',
      direction: '排列方向',
      gap: '子项间距，数字按 px 计算'
    },
    input: {
      'v-model': '绑定值',
      type: '类型',
      'type-values': 'text 和其他原生 input 的 type 值',
      disabled: '是否禁用',
      name: '原生属性',
      tabindex: '原生属性',
      maxlength: '原生属性',
      minlength: '原生属性',
      placeholder: '输入框占位文本',
      clearable: '是否可清空',
      size: '输入框尺寸',
      'prefix-icon': '输入框头部图标',
      'suffix-icon': '输入框尾部图标',
      autocomplete: '原生属性',
      autofocus: '原生属性',
      readonly: '原生属性',
      'text-align': '输入框文字对齐方式',
      'text-align-values': '同 css 中 text-align 的值',
      id: '原生 input 的 id，供 label 的 for 属性关联',
      inputmode: '原生 inputmode 属性',
      enterkeyhint: '原生 enterkeyhint 属性',
      'aria-label': '原生 input 的 aria-label',
      'aria-invalid': '原生 input 的 aria-invalid',
      rows: '原生属性',
      'auto-size': '自适应内容高度'
    },
    textarea: {
      'v-model': '绑定值',
      disabled: '是否禁用',
      name: '原生属性',
      rows: '原生属性',
      tabindex: '原生属性',
      maxlength: '原生属性',
      minlength: '原生属性',
      placeholder: '输入框占位文本',
      clearable: '是否可清空',
      size: '输入框尺寸',
      autocomplete: '原生属性',
      autofocus: '原生属性',
      readonly: '原生属性',
      'text-align': '输入框文字对齐方式',
      'text-align-values': '同 css 中 text-align 的值',
      'auto-size': '自适应内容高度',
      id: '原生 input 的 id，供 label 的 for 属性关联',
      'aria-label': '原生 input 的 aria-label',
      'aria-invalid': '原生 input 的 aria-invalid',
      inputmode: '原生 inputmode 属性',
      enterkeyhint: '原生 enterkeyhint 属性'
    },
    select: {
      'v-model': '绑定值',
      name: '原生表单提交时的字段名，提交的是选中项的值',
      disabled: '是否禁用',
      placeholder: '占位符',
      clearable: '是否可清空',
      size: '选择器的尺寸',
      'empty-text': '选项为空时显示的文字',
      'empty-text-default': '暂无数据... \\[ o_x ]/',
      filterable: '展开后能否输入文字筛选选项',
      'no-match-text': '搜索不到选项时显示的文字',
      'no-match-text-default': '无匹配数据... \\[ o_x ]/'
    },
    option: {
      value: '选项的值',
      label: '选项的标签',
      'label-default': '与 value 相同',
      disabled: '是否禁用'
    },
    switch: {
      'v-model': '绑定值',
      value: 'switch input 的 value',
      name: '原生 name 属性',
      disabled: '禁用状态',
      'aria-label': '开关的 aria-label',
      tabindex: '外层已作为开关处理时传 -1，避免重复的 Tab 停靠点'
    },
    slider: {
      'v-model': '绑定值',
      min: '最小值',
      max: '最大值',
      step: '步长',
      disabled: '禁用状态',
      tooltip: '显示 tooltip',
      'show-value': '在轨道左侧显示当前数值，格式与 tooltip 相同',
      'aria-label': '滑块的 aria-label'
    },
    form: {
      inline: '行内表单模式',
      'label-width': '表单标签的宽度',
      'label-position': '表单标签的位置'
    },
    'form-item': {
      label: '表单标签的内容',
      'label-width': '表单标签的宽度',
      required: '是否必填',
      hint: '控件下方的提示文字',
      error: '控件下方的错误文字，设置后表单项显示为错误状态'
    },
    table: {
      data: '显示的数据',
      border: '是否带有纵向边框',
      'empty-text': '空数据时显示的文本内容',
      'empty-text-default': '暂无数据... \\[ o_x ]/',
      sticky: '滚动页面或外层滚动容器时，表头吸附在顶部。数字（按 px 计算）或 CSS 长度为离顶部的距离，用来避开固定的导航栏。设置了 max-height 时不起作用',
      'max-height': '表格最大高度，数字按 px 计算，超出后在表格内滚动，表头固定在顶部'
    },
    'table-column': {
      prop: '对应列内容的字段名',
      label: '显示的标题',
      width: '对应列的宽度',
      align: '表头和单元格的对齐方式，默认居中'
    },
    progress: {
      type: '进度条类型',
      size: '环形进度圈大小（只在 type 为 circle 时可用）',
      percent: '百分比',
      color: '进度条颜色',
      arrow: '显示滚动箭头（只在线形进度条上）'
    },
    badge: {
      type: '类型',
      'is-dot': '小圆点',
      value: '显示值',
      'is-new': '显示「NEW!」角标，优先于 value；设置 is-dot 时不显示'
    },
    card: {
      image: '卡片图片',
      avatar: '卡片头像',
      nickname: '卡片昵称',
      title: '卡片标题',
      content: '卡片描述',
      aspect: '封面比例：short 为 700:440，middle 为 1:1，long 为 692:904；也可以传任意数值（宽 / 高）'
    },
    collapse: {
      'v-model': '绑定值，激活的面板',
      accordion: '手风琴模式',
      plain: '朴素面板'
    },
    'collapse-item': {
      title: '面板的标题',
      name: '面板的标识',
      disabled: '禁用状态',
      icon: '标题左侧的图标名'
    },
    tooltip: {
      content: '显示的内容',
      placement: 'tooltip 出现的位置',
      visible: '是否显示',
      disabled: '禁用状态'
    },
    modal: {
      'v-model': '是否显示 modal',
      title: 'modal 的标题',
      mask: '是否展示遮罩',
      'mask-closable': '点击蒙层是否允许关闭',
      closable: '是否显示关闭按钮，fullscreen 模式不支持',
      fullscreen: '全屏模式',
      'show-footer': '是否展示按钮操作区',
      'show-cancel': '是否展示取消按钮',
      'cancel-text': '取消按钮的文字',
      'cancel-text-default': '取消',
      'confirm-text': '确认按钮的文字',
      'confirm-text-default': '确认',
      'title-en': '标题后的英文小标签，如 GENERAL',
      well: '正文放在深色圆角内容区中；false 时正文直接放在弹窗底板上',
      scroll: '正文外包一层 z-scrollbar；false 时正文铺满弹窗剩余高度，需自行处理滚动',
      teleport: '把弹窗的 DOM 移到指定位置，传选择器，如 body。打开的弹窗在浏览器顶层，层级不受位置影响',
      inline: '嵌入页面：原地渲染并铺满父元素，没有遮罩、入场动画、滚动锁定、焦点管理和 Esc 关闭',
      'escape-fallback': '焦点不在任何元素上时，由最上层的弹窗响应 Esc',
      width: '弹窗宽度，数字按 px 计算'
    },
    drawer: {
      'v-model': '是否显示 drawer',
      title: 'drawer 的标题',
      mask: '是否展示遮罩',
      'mask-closable': '点击蒙层是否允许关闭',
      closable: '是否显示关闭按钮，fullscreen 模式不支持',
      fullscreen: '全屏模式',
      'show-footer': '是否展示按钮操作区',
      'show-cancel': '是否展示取消按钮',
      'cancel-text': '取消按钮的文字',
      'cancel-text-default': '取消',
      'confirm-text': '确认按钮的文字',
      'confirm-text-default': '确认',
      'title-en': '标题后的英文小标签，如 GENERAL',
      inline: '嵌入页面：原地渲染并铺满父元素，没有遮罩、入场动画、滚动锁定、焦点管理和 Esc 关闭',
      teleport: '把弹窗的 DOM 移到指定位置，传选择器，如 body。打开的弹窗在浏览器顶层，层级不受位置影响',
      well: '正文放在深色圆角内容区中；false 时正文直接放在弹窗底板上',
      'escape-fallback': '焦点不在任何元素上时，由最上层的弹窗响应 Esc',
      scroll: '正文外包一层 z-scrollbar；false 时正文铺满弹窗剩余高度，需自行处理滚动',
      width: '抽屉宽度，数字按 px 计算'
    },
    scrollbar: {
      fixed: '设置内容不超过 container 时是否显示滚动条，\n可单独设置 x 轴和 y 轴',
      'hide-scroll': '隐藏滚动条，优先级高于 fixed',
      resizable: '尺寸是否会变化，若 container 尺寸不会发生变化，\n设置为 false 可以优化性能'
    },
    backtop: {
      target: '触发滚动的元素',
      'visible-height': '显示按钮的滚动高度阈值',
      right: '按钮的窗口右边距',
      bottom: '按钮的窗口底部边距'
    },
    pattern: {
      type: '图案类型'
    },
    marquee: {
      fixed: '是否铺满整个窗口并垫在页面最底下（全站背景）；默认铺满最近的定位父元素',
      paused: '是否暂停字带滚动，例如全屏弹窗盖住时'
    },
    bangboo: {
      size: '高度，数字按 px 计算，不传时为 80px',
      color: '身体的颜色：white 用在深色底上，black 用在浅色底上',
      speed: '跑动速度的倍数，不传时为 1（游戏里的速度）',
      label: '给读屏软件的文字，如“加载中”；不传时读屏软件会跳过'
    },
    'now-loading': {
      size: '高度，数字按 px 计算，不传时为 80px',
      color: '文字和邦布的颜色：white 用在深色底上，black 用在浅色底上',
      bangboo: '是否带邦布，false 时单文字',
      speed: '动画速度的倍数，不传时为 1（游戏里的速度）',
      label: '给读屏软件的文字，不传时用语言包里的“加载中”'
    },
    fairy: {
      state: '表情：normal 普通，thinking 思考，comforting 安慰',
      size: '宽高，数字按 px 计算，不传时为 160px',
      simple: '简洁样式，适合头像这样的小尺寸',
      interactive: '移动鼠标或点击画面抖动',
      label: '给读屏软件的文字，如“Fairy 正在思考”；不传时读屏软件会跳过'
    },
    'radio-button': {
      'v-model': '绑定值，选中的 radio 的 value',
      value: 'radio input 的 value',
      disabled: '禁用状态',
      size: '尺寸',
      name: '原生 name 属性',
      label: '不用默认插槽时显示的文字'
    },
    'checkbox-button': {
      'v-model': '绑定值，选中的 checkbox 的 value',
      value: 'checkbox input 的 value',
      disabled: '禁用状态',
      size: '尺寸',
      name: '原生 name 属性',
      indeterminate: '半选状态',
      label: '不用默认插槽时显示的文字'
    },
    message: {
      message: '消息内容',
      type: '类型',
      placement: '显示位置：top 在屏幕上方，bottom 在屏幕下方',
      icon: '左侧图标。true 按 type 选择，也可以传 info、warning、error；false 不显示'
    }
  },
  slot: {
    'collapse-item': {
      default: '面板内容',
      title: '面板标题',
      extra: '标题右侧、折叠钮左边的附加内容（点它不会展开或收起）'
    },
    'tab-panel': {
      default: '选项卡的内容',
      label: '选项卡的标题'
    },
    dropdown: {
      default: '触发下拉的元素',
      dropdown: '下拉列表，z-dropdown-item 组件'
    },
    input: {
      prefix: '输入框头部内容',
      suffix: '输入框尾部内容',
      prepend: '输入框前置内容',
      append: '输入框后置内容'
    },
    select: {
      default: 'option 列表',
      empty: '选项为空时显示的内容'
    },
    'form-item': {
      default: '表单项内容',
      label: '表单标签的内容',
      hint: '自定义提示内容',
      error: '自定义错误内容'
    },
    table: {
      empty: '空数据时显示的自定义内容'
    },
    'table-column': {
      default: '自定义列的内容，参数为 { row, column, index }',
      header: '自定义表头的内容，参数为 { column }'
    },
    tooltip: {
      default: '触发 tooltip 的内容',
      content: 'tooltip 显示的内容'
    },
    modal: {
      default: 'modal 的内容',
      title: 'modal 标题区的内容',
      footer: 'modal 按钮操作区的内容'
    },
    drawer: {
      default: 'drawer 的内容',
      title: 'drawer 标题区的内容',
      footer: 'drawer 按钮操作区的内容'
    },
    scrollbar: {
      default: '滚动区域里的内容'
    },
    button: {
      default: '按钮文字'
    },
    link: {
      default: '链接文字'
    },
    collapse: {
      default: 'z-collapse-item 列表'
    },
    menu: {
      default: 'z-menu-item 列表'
    },
    'menu-item': {
      default: '菜单项的内容，不传时显示 title'
    },
    badge: {
      default: '徽标附着的内容'
    },
    tabs: {
      default: 'z-tab-panel 列表'
    },
    radio: {
      default: '选项的文字，不传时显示 label'
    },
    'radio-group': {
      default: 'z-radio 或 z-radio-button 列表'
    },
    'radio-button': {
      default: '选项的文字，不传时显示 label'
    },
    checkbox: {
      default: '选项的文字，不传时显示 label'
    },
    'checkbox-group': {
      default: 'z-checkbox 或 z-checkbox-button 列表'
    },
    'checkbox-button': {
      default: '选项的文字，不传时显示 label'
    },
    option: {
      default: '选项的内容，不传时显示 label'
    },
    'dropdown-item': {
      default: '菜单项的内容'
    },
    card: {
      default: '卡片正文下方的自定义内容'
    },
    message: {
      default: '自定义消息内容，例如带图标的文字'
    },
    progress: {
      default: '环形进度条中间的内容'
    },
    form: {
      default: 'z-form-item 列表'
    },
    pattern: {
      default: '显示在图案上面的内容'
    }
  },
  event: {
    menu: {
      change: '菜单激活回调',
      'change-params': '选中的菜单项的 name'
    },
    tabs: {
      change: '选项激活回调',
      'change-params': '选中的选项的 name'
    },
    dropdown: {
      command: '点击菜单项触发的事件回调',
      'command-params': 'dropdown-item 的 command',
      trigger: '下拉列表出现/隐藏时触发',
      'trigger-params': '出现则为 true，隐藏则为 false'
    },
    pagination: {
      change: '当前页改变时触发',
      'change-params': '当前页'
    },
    radio: {
      change: '绑定值变化时触发的回调',
      'change-params': '选中的 radio 的 value 值'
    },
    'radio-group': {
      change: '绑定值变化时触发的回调',
      'change-params': '选中的 radio 的 value 值'
    },
    checkbox: {
      change: '绑定值变化时触发的回调',
      'change-params': '选中的 checkbox 的 value 值'
    },
    'checkbox-group': {
      change: '绑定值变化时触发的回调',
      'change-params': '选中的 checkbox 的 value 值'
    },
    input: {
      blur: 'input 失去焦点',
      focus: 'input 获得焦点',
      change: 'input 内容改变',
      input: 'input 的值改变',
      clear: 'input 点击清空'
    },
    textarea: {
      blur: 'textarea 失去焦点',
      focus: 'textarea 获得焦点',
      change: 'textarea 内容改变',
      input: 'textarea 的值改变'
    },
    select: {
      change: '选中值发生变化时触发',
      'change-params': '当前选中的值',
      clear: '点击清空时触发'
    },
    switch: {
      change: 'switch 状态变化时触发的回调',
      'change-params': '新状态的值'
    },
    slider: {
      change: '值改变时触发',
      'change-params': '改变后的值',
      'input-params': '当前值',
      input: '拖动过程中数值变化时触发'
    },
    collapse: {
      change: '激活面板改变时触发的回调',
      'change-params': '激活的面板'
    },
    modal: {
      open: 'modal 打开的回调',
      close: 'modal 关闭的回调，关闭按钮 或 遮罩层 触发',
      cancel: 'modal 取消的回调',
      confirm: 'modal 确认的回调',
      closed: '离场动画结束、页面解除滚动锁定后触发'
    },
    drawer: {
      open: 'drawer 打开的回调',
      close: 'drawer 关闭的回调，关闭按钮 或 遮罩层 触发',
      cancel: 'drawer 取消的回调',
      confirm: 'drawer 确认的回调',
      closed: '离场动画结束、页面解除滚动锁定后触发'
    },
    form: {
      submit: '提交表单时触发（按回车等），浏览器的原生提交已被阻止'
    },
    button: {
      click: '点击按钮时触发'
    },
    link: {
      click: '点击链接时触发；禁用或设置了 href 时不触发'
    },
    'radio-button': {
      change: '绑定值变化时触发的回调',
      'change-params': '选中的 radio 的 value 值'
    },
    'checkbox-button': {
      change: '绑定值变化时触发的回调',
      'change-params': '选中的 checkbox 的 value 值'
    },
    message: {
      loop: '文字太长需要滚动时触发，参数是滚完一圈的毫秒数，useMessage 据此延长显示时间'
    }
  },
  option: {
    confirm: {
      title: '标题。dialog 显示在标题栏；band 里标题是主句，message 变成下面的灰色说明',
      message: '正文，或返回 VNode 的渲染函数',
      type: '样式：band = 全屏横条，dialog = 带标题栏的弹窗',
      confirmText: '确认键文字',
      cancelText: '取消键文字',
      'confirmText-default': '确认',
      'cancelText-default': '取消',
      showCancel: '是否显示取消键；false = 只有确认键',
      danger: '危险操作：确认键的勾改成红色，焦点默认放在取消键上',
      checkbox: '勾选行的文字；不传就没有勾选行',
      checked: '勾选行的初始状态',
      onCheck: '关闭时回调勾选行的最终状态（确认、取消都会调用）',
      width: '弹窗宽度，同 z-modal 的 width',
      customClass: '加在弹窗根元素上的类名',
      maskClosable: '点遮罩是否关闭（关闭 = 取消）'
    },
    wipe: {
      text: '中线横带上的字；不传就只有横带',
      color: '第一层箭头的颜色，第二、三层是它压暗到 50%、25%',
      onCovered: '整屏盖满后调用，用来在底下切换页面；返回 Promise 时等它完成再揭开'
    },
    message: {
      message: '消息文字',
      type: '主题',
      duration: '显示时间，毫秒',
      icon: '左侧图标。true 按 type 选择，也可以指定图标，false 不显示；不设置时，纯文字消息显示图标，自定义内容不显示',
      placement: '显示位置',
      key: '判断是不是同一条消息：重复触发时不叠加，只重新计时',
      customClass: '加在消息根元素上的类名',
      onClose: '消息收起并从页面移除后调用'
    }
  },
  method: {
    confirm: {
      close: '关掉所有还开着的确认框，都按取消（false）结算，如 confirm.close()'
    },
    message: {
      warning: '显示 warning 主题的 message，参数与 message options 一致',
      error: '显示 error 主题的 message，参数与 message options 一致'
    },
    textarea: {
      focus: '使输入框获得焦点',
      blur: '使输入框失去焦点',
      textarea: '原生 textarea 元素'
    },
    input: {
      focus: '使输入框获得焦点',
      blur: '使输入框失去焦点',
      input: '原生 input 元素',
      textarea: 'type 为 textarea 时的原生 textarea 元素'
    },
    scrollbar: {
      scrollTarget: '实际滚动的元素，可以传给 z-backtop 的 target'
    },
    dropdown: {
      open: '展开下拉列表',
      close: '收起下拉列表',
      highlight: '标出某一项，参数为 first、last、next、prev 或 initial'
    }
  },
  guide: {
    usage: {
      title: '按需引入和类型',
      partial: '全局注册部分组件',
      sfc: '在单文件组件里引入',
      types: 'TypeScript',
      layers: 'Tailwind'
    },
    theming: {
      title: '主题',
      global: '全局修改',
      scoped: '局部修改',
      tokens: '变量列表'
    },
    nuxt: {
      title: '在 Nuxt 中使用',
      config: 'nuxt.config.ts',
      plugin: 'plugins/zui.client.ts',
      ssr: '服务端渲染'
    },
    browser: {
      title: '浏览器支持'
    },
    ai: {
      title: 'AI',
      llms: 'llms.txt',
      'llms-links': '<ul><li><a href="llms.txt" target="_blank">llms.txt</a></li><li><a href="llms-full.txt" target="_blank">llms-full.txt</a></li><li><a href="components/button.md" target="_blank">components/button.md</a></li></ul>',
      package: 'npm包内文件'
    }
  }
}
