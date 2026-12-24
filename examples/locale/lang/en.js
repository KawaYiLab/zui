export default {
  global: {
    code: {
      show: 'Show Code',
      hide: 'Hide Code'
    },
    attr: {
      prop: 'Attribute',
      desc: 'Description',
      type: 'Type',
      values: 'Accepted',
      default: 'Default'
    },
    event: {
      name: 'Event Name',
      desc: 'Description',
      params: 'Parameters'
    },
    slot: {
      name: 'Slot Name',
      desc: 'Description'
    },
    method: {
      name: 'Method',
      desc: 'Description'
    },
    404: {
      home: 'Home Page'
    },
    menu: {
      text: 'MENU'
    },
    token: {
      name: 'Variable',
      value: 'Default'
    },
    browser: {
      name: 'Browser',
      version: 'Minimum version'
    }
  },
  layout: {
    lang: '切换中文',
    menu: {
      changelog: 'Changelog',
      'getting-started': 'Quick Start',
      general: 'Basic',
      icon: 'Icon',
      button: 'Button',
      link: 'Link',
      navigation: 'Navigation',
      menu: 'Menu',
      tabs: 'Tabs',
      dropdown: 'Dropdown',
      pagination: 'Pagination',
      'data-entry': 'Data Entry',
      radio: 'Radio',
      checkbox: 'Checkbox',
      input: 'Input',
      textarea: 'Textarea',
      select: 'Select',
      switch: 'Switch',
      slider: 'Slider',
      form: 'Form',
      'data-display': 'Data Display',
      table: 'Table',
      progress: 'Progress',
      badge: 'Badge',
      card: 'Card',
      collapse: 'Collapse',
      feedback: 'Feedback',
      tooltip: 'Tooltip',
      message: 'Message',
      modal: 'Modal',
      confirm: 'Confirm',
      drawer: 'Drawer',
      wipe: 'Wipe',
      'now-loading': 'NowLoading',
      bangboo: 'Bangboo',
      fairy: 'Fairy',
      other: 'Other',
      scrollbar: 'Scrollbar',
      backtop: 'Backtop',
      pattern: 'Pattern',
      marquee: 'Marquee',
      guide: 'Guide',
      usage: 'Imports and Types',
      theming: 'Theming',
      nuxt: 'Nuxt',
      browser: 'Browser Support',
      ai: 'AI'
    },
    float: {
      italic: 'Global Italic',
      bold: 'Global Bold'
    }
  },
  'getting-started': {
    title: 'Getting Started',
    brief: 'zui is a Vue 3 UI library inspired by <i><b>Zenless Zone Zero</b></i>, forked from <a href="https://github.com/ChrisChan13/zenless-ui" target="_blank" rel="noopener">ChrisChan13/zenless-ui</a>. Sizes, colors and animations are rebuilt from measurements of the game client.',
    install: 'Installation',
    'install-desc': 'Install it from npm. Vue 3.5 or later is required:',
    'css-desc': 'Component styles assume<code>border-box</code>sizing. Add this global style to your page:',
    import: 'Import zui',
    'import-desc': 'Register the components and import the stylesheet in<code>main.js</code>:',
    config: 'Global Config',
    'config-desc': `When importing zui, you can pass a global config object. It supports two properties:<code>isBold</code>sets whether components use bold text, and<code>isItalic</code>sets whether components use italic text (only some components support italic):`,
    'config-part': `<code>isBold</code>and<code>isItalic</code>can also be changed at runtime:`,
    i18n: 'Internationalization',
    'i18n-desc': 'Components use Chinese by default. To use another language, configure it as follows:',
    notes: 'Notes',
    'notes-desc': `<ul>
  <li>Some animations are kept in sync across components with<code>requestAnimationFrame</code>and<code>document.getAnimations</code></li>
  <li>The textures in<code>packages/theme/assets/</code>are taken from the Zenless Zone Zero client, and<code>impact.woff2</code>is a subset of the Impact font. They are not covered by the MIT license</li>
  <li>Report issues and suggestions on <a href="https://github.com/KawaYiLab/zui/issues" target="_blank" rel="noopener">GitHub Issues</a></li>
</ul>`
  },

  component: {
    icon : {
      title: 'Icon',
      usage: 'Usage',
      'usage-desc': `Just assign the class name to<code>z-icon-iconName</code>, or use<code>z-icon</code>component.`,
      tips: 'Tips',
      'tips-desc': `Import your own icon-font lib, replace those icons' class name to<code>z-icon-iconName</code>format to extend Zenless' icon lib.`,
      icons: 'Icons'
    },
    button: {
      title: 'Button',
      usage: 'Usage',
      default: 'Default',
      primary: 'Primary',
      success: 'Success',
      info: 'Info',
      warning: 'Warning',
      danger: 'Danger',
      plain: 'Plain',
      hollow: 'Hollow',
      ether: 'Ether',
      fire: 'Fire',
      electric: 'Electric',
      ice: 'Ice',
      physical: 'Physical',
      highlight: 'Highlight',
      disabled: 'Disabled Button',
      icon: 'Icon Button',
      loading: 'Loading Button',
      size: 'Sizes',
      extra: 'Extra',
      large: 'Large',
      small: 'Small',
      mini: 'Mini'
    },
    link: {
      title: 'Link',
      usage: 'Usage',
      default: 'Default',
      primary: 'Primary',
      success: 'Success',
      info: 'Info',
      warning: 'Warning',
      danger: 'Danger',
      ether: 'Ether',
      fire: 'Fire',
      electric: 'Electric',
      ice: 'Ice',
      physical: 'Physical',
      highlight: 'Highlight',
      disabled: 'Disabled Link',
      underline: 'Underline',
      'without-underline': 'Without Underline',
      'with-underline': 'With Underline',
      icon: 'Icon',
      confirm: 'Confirm',
      cancel: 'Cancel'
    },
    menu: {
      title: 'Menu',
      usage: 'Usage',
      graphics: 'Graphics',
      input: 'Input',
      sound: 'Audio',
      language: 'Language'
    },
    tabs: {
      title: 'Tabs',
      usage: 'Usage',
      'tab-1': 'Base Stats',
      'tab-2': 'Skills',
      'tab-3': 'Equipment',
      custom: 'Custom Tab',
      disabled: 'Disabled Tab'
    },
    dropdown: {
      title: 'Dropdown',
      usage: 'Usage',
      button: 'Dropdown List',
      'act-1': 'Lv.30',
      'act-2': 'Lv.40',
      'act-3': 'Lv.50',
      'act-4': 'Lv.60',
      click: 'Click to Trigger',
      hiding: 'Hiding Behavior',
      size: 'Sizes',
      extra: 'Extra List',
      large: 'Large List',
      default: 'Default List',
      small: 'Small List',
      mini: 'Mini List'
    },
    pagination: {
      title: 'Pagination',
      usage: 'Usage',
      minimal: 'Minimal'
    },
    radio: {
      title: 'Radio',
      usage: 'Usage',
      'opt-1': 'Option A',
      'opt-2': 'Option B',
      'opt-3': 'Option C',
      disabled: 'Disabled Radio',
      group: 'Radio Group',
      size: 'Size',
      extra: 'Extra Option',
      large: 'Large Option',
      default: 'Default Option',
      small: 'Small Option',
      mini: 'Mini Option',
      button: 'Button Style'
    },
    checkbox: {
      title: 'Checkbox',
      usage: 'Usage',
      'opt-1': 'Option A',
      'opt-2': 'Option B',
      'opt-3': 'Option C',
      disabled: 'Disabled',
      group: 'Checkbox Group',
      limit: 'Limited Items Checked',
      indeterminate: 'Indeterminate',
      all: 'Check All',
      size: 'Size',
      extra: 'Extra Option',
      large: 'Large Option',
      default: 'Default Option',
      small: 'Small Option',
      mini: 'Mini Option',
      button: 'Button Style'
    },
    input: {
      title: 'Input',
      usage: 'Usage',
      placeholder: 'Please Input',
      disabled: 'Disabled',
      clearable: 'Clearable',
      password: 'Password',
      'pwd-placeholder': 'Please Input Password',
      mixed: 'Mixed Input',
      combined: 'Combined Input',
      'combined-code': 'Captcha',
      'combined-send': 'Send',
      size: 'Sizes'
    },
    textarea: {
      title: 'Textarea',
      usage: 'Usage',
      placeholder: 'Please Input',
      disabled: 'Disabled',
      rows: 'Rows of Textarea',
      'auto-size': 'Autosize Textarea'
    },
    select: {
      title: 'Select',
      usage: 'Usage',
      placeholder: 'Select',
      'opt-1': 'Lv.30',
      'opt-2': 'Lv.40',
      'opt-3': 'Lv.50',
      'opt-4': 'Lv.60',
      disabled: 'Disabled',
      clearable: 'Clearable',
      filterable: 'Filterable',
      'filterable-desc': 'Typing while the list is open jumps to the first option that starts with what you typed. With <code>filterable</code>, the input becomes editable when the list opens and filters options by label (case-insensitive substring match); use the arrow keys to move and Enter to select.',
      custom: 'Custom Template',
      size: 'Sizes'
    },
    switch: {
      title: 'Switch',
      usage: 'Usage',
      disabled: 'Disabled'
    },
    slider: {
      title: 'Slider',
      usage: 'Usage',
      tooltip: 'Show Tooltip',
      disabled: 'Disabled',
      'show-value': 'Show Value'
    },
    form: {
      title: 'Form',
      usage: 'Usage',
      align: 'Label Position',
      left: 'Left',
      right: 'Right',
      top: 'Top',
      message: 'Hint and Error',
      inline: 'Inline Form',
      nickname: 'Nickname',
      zone: 'Default Zone',
      'zone-filter': 'Zone',
      'zone-all': 'All',
      'zone-water': 'Off-topic',
      'zone-guide': 'Guides',
      public: 'Public Profile',
      notify: 'Notifications',
      'notify-all': 'All',
      'notify-mention': 'Mentions only',
      email: 'Email',
      password: 'New Password',
      confirm: 'Confirm Password',
      'password-hint': 'At least 8 characters with letters and numbers',
      'confirm-error': 'The passwords do not match',
      code: 'Code',
      send: 'Send',
      keyword: 'Keyword',
      search: 'Search'
    },
    table: {
      title: 'Table',
      usage: 'Usage',
      sticky: 'Sticky Header',
      'max-height': 'Fixed Header',
      'col-type': 'Signal Type',
      'col-name': 'Signal',
      'col-from': 'Channel Type',
      'col-date': 'Search Time',
      data: [{
        type: 'Agents',
        name: 'Ellen Joe',
        color: '#ffb500',
        from: 'Exclusive Channel',
        date: '2024-07-09 20:13:29'
      }, {
        type: 'Agents',
        name: 'Nicole Demara',
        color: '#e900ff',
        from: 'Exclusive Channel',
        date: '2024-07-09 20:13:29'
      }, {
        type: 'W-Engines',
        name: '[Lunar] Decrescent',
        from: 'Exclusive Channel',
        date: '2024-07-09 20:13:29'
      }, {
        type: 'W-Engines',
        name: '[Magnetic Storm] Charlie',
        from: 'Exclusive Channel',
        date: '2024-07-09 20:13:29'
      }, {
        type: 'W-Engines',
        name: '[Vortex] Hatchet',
        from: 'Exclusive Channel',
        date: '2024-07-09 20:13:29'
      }]
    },
    progress: {
      title: 'Progress',
      usage: 'Usage',
      circle: 'Circular Progress Bar',
      arrow: 'Mission Arrows'
    },
    badge: {
      title: 'Badge',
      usage: 'Usage',
      type: 'Types',
      mail: 'Mail',
      task: 'Commission',
      shop: 'Shop',
      default: 'Default',
      primary: 'Primary',
      success: 'Success',
      info: 'Info',
      warning: 'Warning',
      ether: 'Ether',
      fire: 'Fire',
      electric: 'Electric',
      ice: 'Ice',
      physical: 'Physical',
      dot: 'Little Dot',
      new: 'New Mark'
    },
    card: {
      title: 'Card',
      usage: 'Usage',
      'demo-title': '[ NEWS ] Zenless Ver.1.0',
      'demo-content': 'Today is Oct.30 2024, the v1.0 of Zenless finally OUT NOW!',
      custom: 'Extra Content',
      views: 'Views',
      likes: 'Likes',
      comments: 'Comments',
    },
    collapse: {
      title: 'Collapse',
      usage: 'Usage',
      'data-1': [{
        title: 'Additional Ability: Rising Storm',
        content: 'When another character in your squad shares the same Attribute of Faction'
      }, {
        title: 'Additional Ability: Elegant Predator',
        content: 'When another character in your squad shares the same Attribute of Faction'
      }, {
        title: 'Additional Ability: Banquet of Perfection',
        content: 'When another character in your squad shares the same Attribute of Faction'
      }],
      'data-2': [{
        title: 'Video Store Lv.1',
        content: 'Business Performance: Niche Store -- A humble neighborhood video store, quietly trading its path with limited extra income.'
      }, {
        title: 'Video Store Lv.2',
        content: 'Business Performance: Earning Some Glances -- Occasionally, new faces find their way here, ensuring daily earnings that manage to keep the store afloat.'
      }, {
        title: 'Video Store Lv.3',
        content: 'Business Performance: Earing Loyalty -- A number of regular patrons grace your doorstep, and the store consistently stays in the black.'
      }, {
        title: 'Video Store Lv.4',
        content: 'Business Performance: Customer-Approved -- With a loyal clientele, you are often recommended to friends by repeat customers, securing a steady and profitable daily income.'
      }, {
        title: 'Video Store Lv.5',
        content: `Business Performance: A Local Icon -- You've become a well-regarded unique store in the neighborhood, generating a constant influx of substantial daily earnings.`
      }, {
        title: 'Video Store Lv.6',
        content: `Business Performance: Trendsetting Store -- The store's reputation has spread widely in the surrounding area, and significant amounts of money flow in every day.`
      }],
      plain: 'Plain',
      accordion: 'Accordion',
      icon: 'With Icon',
      custom: 'Custom Template',
      disabled: 'Disabled'
    },
    tooltip: {
      title: 'Tooltip',
      usage: 'Usage',
      'bl-text': 'Bottom Left Prompt Text',
      bl: 'BL',
      'bottom-text': 'Bottom Prompt Text',
      bottom: 'Bottom',
      'br-text': 'Bottom Right Prompt Text',
      br: 'BR',
      'rt-text': 'Right Top Prompt Text',
      rt: 'RT',
      'right-text': 'Right Prompt Text',
      right: 'Right',
      'rb-text': 'Right Bottom Prompt Text',
      rb: 'RB',
      'lt-text': 'Left Top Prompt Text',
      lt: 'LT',
      'left-text': 'Left Prompt Text',
      left: 'Left',
      'lb-text': 'Left Bottom Prompt Text',
      lb: 'LB',
      'tl-text': 'Top Left Prompt Text',
      tl: 'TL',
      'top-text': 'Top Prompt Text',
      top: 'Top',
      'tr-text': 'Top Right Prompt Text',
      tr: 'TR',
      disabled: 'Disabled',
      prompt: 'Prompt Text',
      'disabled-button': 'Disabled Tooltip',
      custom: 'Custom Template',
      'custom-button': 'Customized Tooltip'
    },
    message: {
      title: 'Message',
      usage: 'Usage',
      show: 'Show Message',
      type: 'Types',
      success: 'Success Message',
      warning: 'Warning Message',
      error: 'Error Message',
      import: 'Import Message',
      'import-desc': `In this case you should call<code>message(options)</code>. If the given "options" is a string, it equals to "options.message". We have also registered methods for different types, e.g.<code>message.success(options)</code>.`,
      text: 'This is a message.',
      'success-text': 'Congrats, this is a success message.',
      'warning-text': 'Warning, this is a warning message.',
      'error-text': 'Oops, this is a error message.'
    },
    confirm: {
      title: 'Confirm',
      usage: 'Usage',
      open: 'Open Confirm',
      'basic-title': 'Leave this page?',
      'basic-text': 'Unsaved changes will be lost',
      confirmed: 'Confirmed',
      cancelled: 'Cancelled',
      dialog: 'Dialog Style',
      'dialog-title': 'Leave this page',
      'dialog-text': 'Unsaved changes will be lost.\nUploaded images stay in your drafts, so you can keep editing later.',
      alert: 'Single Button',
      'alert-text': 'Too many requests. Please try again later.',
      danger: 'Dangerous Action',
      'danger-title': 'Delete your account?',
      'danger-text': 'Your account and all its data will be permanently deleted. This cannot be undone',
      'danger-ok': 'Delete',
      checkbox: 'Checkbox',
      'check-title': 'Squad reminder',
      'check-text': 'Your squad has open slots. Consider filling them before deploying.',
      'check-label': "Don't show again",
      import: 'Import Confirm',
      'import-desc': '<code>confirm(options)</code> returns a Promise: <code>true</code> for the confirm button; <code>false</code> for cancel, the close button, the mask or Esc. If "options" is a string, it equals to "options.message". A confirm can stack on top of other dialogs.'
    },
    wipe: {
      title: 'Wipe',
      usage: 'Usage',
      play: 'Play Wipe',
      color: 'Color',
      red: 'Red',
      blue: 'Blue',
      green: 'Green',
      purple: 'Purple',
      covered: 'Swap Content While Covered',
      next: 'Next Page',
      page: 'Page',
      import: 'Import Wipe',
      'import-desc': '<code>wipe(options)</code> returns a Promise that resolves once the screen is revealed. <code>onCovered</code> is called when the screen is fully covered, and the reveal waits for the Promise it returns. If <code>onCovered</code> throws, the screen is still revealed and the Promise then rejects with that error. If "options" is a string, it equals to "options.text". With reduced motion on, it plays a fade instead.'
    },
    modal: {
      title: 'Modal',
      usage: 'Usage',
      open: 'Open Modal',
      'modal-title': 'Title',
      'modal-text': 'This is a message.',
      'form-title': 'Edit profile',
      nickname: 'Nickname',
      'nickname-placeholder': 'Up to 16 characters',
      signature: 'Bio',
      'signature-placeholder': 'Tell us about yourself',
      saved: 'Saved: ',
      fullscreen: 'Fullscreen'
    },
    drawer: {
      title: 'Drawer',
      usage: 'Usage',
      open: 'Open Drawer',
      'drawer-title': 'Title',
      'drawer-text': 'This is a message.',
      fullscreen: 'Fullscreen'
    },
    scrollbar: {
      title: 'Scrollbar',
      usage: 'Usage'
    },
    backtop: {
      title: 'Backtop',
      usage: 'Usage',
      'usage-desc': 'Checkout the bottom-right button of the screen'
    },
    pattern: {
      title: 'Pattern',
      usage: 'Usage'
    },
    marquee: {
      title: 'Marquee',
      usage: 'Basic Usage',
      pause: 'Pause'
    },
    bangboo: {
      title: 'Bangboo',
      usage: 'Basic Usage',
      size: 'Sizes',
      color: 'On Light Backgrounds',
      speed: 'Speeds'
    },
    'now-loading': {
      title: 'NowLoading',
      usage: 'Basic Usage',
      text: 'Text Only'
    },
    fairy: {
      title: 'Fairy',
      usage: 'Basic Usage',
      state: 'Expressions',
      switch: 'Switching Expressions',
      size: 'Sizes',
      simple: 'Simple Style',
      interactive: 'Interactive'
    }
  },
  attribute: {
    icon: {
      name: `icon's name, without the "z-icon-" prefix`,
      size: `icon's size, "px" for type number`,
      color: `icon's color`
    },
    button: {
      size: `button's size`,
      type: `button's type`,
      icon: `button's icon name`,
      loading: 'loading button',
      disabled: 'disabled button',
      plain: 'plain button',
      round: 'round button',
      circle: 'circle button',
      hollow: 'hollow button',
      highlight: 'highlighted button',
      'native-type': `native button's type`
    },
    link: {
      type: `link's type`,
      highlight: 'highlighted link',
      underline: 'whether has underline',
      disabled: 'disabled link',
      href: `native link's href`,
      icon: `link's icon name`
    },
    menu: {
      'v-model': `binding value, activated menu-item's name`,
      align: 'Text alignment of menu items (centered by default, as in the game settings page)'
    },
    'menu-item': {
      name: 'unique identification',
      title: `menu-item's title`,
      disabled: 'disabled menu-item',
      icon: `menu-item's icon name`
    },
    tabs: {
      'v-model': `binding value, activated tab-panel's name`,
      placement: 'position of tabs'
    },
    'tab-panel': {
      label: `tab-panel's title`,
      name: 'unique identification',
      disabled: 'disabled tab-panel',
      lazy: 'lazily rendered, render when activated'
    },
    dropdown: {
      trigger: 'how to trigger',
      size: `menu's size`,
      'hide-on-command': 'hide menu after click menu-item',
      align: 'Which side of the trigger the panel aligns to',
      direction: 'Direction the panel opens in. auto picks one based on the available space',
      'max-height': 'Maximum panel height. Numbers are in px; the panel scrolls when content exceeds it',
      eager: 'Renders the panel (hidden) before it is first opened',
      'popup-role': 'ARIA role of the panel',
      disabled: 'Disables the dropdown so it does not open',
      'virtual-focus': 'Keeps focus on the trigger; arrow keys only mark the current item and Enter selects it. For triggers you type into, such as ZSelect with filterable'
    },
    'dropdown-item': {
      command: 'a command to dispatched',
      disabled: 'disabled menu-item',
      active: 'Marks the selected item in a single-choice menu; exposed to screen readers as menuitemradio'
    },
    pagination: {
      'v-model': 'binding value, current page number',
      'page-size': 'item count of each page',
      total: 'total item count',
      'prev-text': 'text for the prev button',
      'next-text': 'text for the next button',
      minimal: 'minimal pagination'
    },
    radio: {
      'v-model': `binding value,\nchosen radio's input value`,
      value: `radio input's value`,
      disabled: 'disabled radio',
      size: `radio's size`,
      name: `native radio input's name`,
      label: 'Text shown when the default slot is not used'
    },
    'radio-group': {
      'v-model': `binding value,\nchosen radio's input value`,
      disabled: 'disabled radios',
      size: `radios' size`,
      direction: 'Layout direction',
      gap: 'Gap between items. Numbers are in px'
    },
    checkbox: {
      'v-model': `binding value, checked\ncheckbox's input value`,
      value: `checkbox input's value`,
      disabled: 'disabled checkbox',
      size: `checkbox's size`,
      name: `native checkbox input's name`,
      indeterminate: `same as native\ncheckbox's indeterminate`,
      label: 'Text shown when the default slot is empty'
    },
    'checkbox-group': {
      'v-model': `binding value, checked\ncheckbox's input value`,
      disabled: 'disabled checkboxes',
      size: `checkboxes' size`,
      min: 'minimum number of\ncheckbox checked',
      max: 'maximum number of\ncheckbox checked',
      direction: 'Layout direction',
      gap: 'Gap between items. Numbers are in px'
    },
    input: {
      'v-model': 'binding value',
      type: `input's type`,
      'type-values': 'text and other native input types',
      disabled: 'disabled input',
      name: `native input's name`,
      tabindex: `native input's tabindex`,
      maxlength: `native input's maxlength`,
      minlength: `native input's minlength`,
      placeholder: `input's placeholder`,
      clearable: 'clearable input',
      size: `input's size`,
      'prefix-icon': `input's prefix icon`,
      'suffix-icon': `input's suffix icon`,
      autocomplete: `native input's autocomplete`,
      autofocus: `native input's autofocus`,
      readonly: `native input's readonly`,
      'text-align': `input's text alignment`,
      'text-align-values': 'same as text-align in CSS',
      id: 'id of the native input, for use with a label\'s for attribute',
      inputmode: 'Native inputmode attribute',
      enterkeyhint: 'Native enterkeyhint attribute',
      'aria-label': 'aria-label of the native input',
      'aria-invalid': 'aria-invalid of the native input',
      rows: `native input's rows`,
      'auto-size': 'adaptive height of textarea'
    },
    textarea: {
      'v-model': 'binding value',
      disabled: 'disabled textarea',
      name: `native input's name`,
      rows: `native input's rows`,
      tabindex: `native input's tabindex`,
      maxlength: `native input's maxlength`,
      minlength: `native input's minlength`,
      placeholder: `textarea's placeholder`,
      size: `textarea's size`,
      autocomplete: `native input's autocomplete`,
      autofocus: `native input's autofocus`,
      readonly: `native input's readonly`,
      'text-align': `textarea's text alignment`,
      'text-align-values': 'same as text-align in CSS',
      'auto-size': 'adaptive height of textarea',
      id: `id of the native input, for use with a label's for attribute`,
      'aria-label': 'aria-label of the native input',
      'aria-invalid': 'aria-invalid of the native input',
      inputmode: 'Native inputmode attribute',
      enterkeyhint: 'Native enterkeyhint attribute'
    },
    select: {
      'v-model': 'binding value',
      name: 'field name for native form submission; submits the selected value',
      disabled: 'disabled selector',
      placeholder: `selector's placeholder`,
      clearable: 'clearable selector',
      size: `selector's size`,
      'empty-text': 'displayed text when\nthere is no options',
      'empty-text-default': 'No Data... \\[ o_x ]/',
      filterable: 'whether options can be filtered by typing',
      'no-match-text': 'displayed text when\nno option matches',
      'no-match-text-default': 'No matching data... \\[ o_x ]/'
    },
    option: {
      value: `option's value`,
      label: `option's label`,
      'label-default': 'equals to value',
      disabled: 'disabled option'
    },
    switch: {
      'v-model': 'binding value',
      value: `switch input's value`,
      name: `native switch input's name`,
      disabled: 'disabled switch',
      'aria-label': 'aria-label of the switch',
      tabindex: 'Pass -1 when an outer element already acts as the switch, to avoid a duplicate tab stop'
    },
    slider: {
      'v-model': 'binding value',
      min: 'minimum value',
      max: 'maximum value',
      step: 'step size',
      disabled: 'disabled slider',
      tooltip: 'display tooltip value',
      'show-value': 'Shows the current value to the left of the track, formatted like the tooltip',
      'aria-label': 'aria-label of the slider'
    },
    form: {
      inline: `form's inline mode`,
      'label-width': 'width of label',
      'label-position': 'position of label'
    },
    'form-item': {
      label: `form-item's label`,
      'label-width': 'width of label',
      required: 'required field',
      hint: 'Hint text below the control',
      error: 'Error text below the control. The item shows the error state when set'
    },
    table: {
      data: `table's data`,
      border: `display table's vertical border`,
      'empty-text': 'displayed text when there is no data',
      'empty-text-default': 'No Data... \\[ o_x ]/',
      sticky: 'Keep the header at the top while the page or an outer scroll container scrolls. A number (px) or CSS length sets its distance from the top, to clear a fixed nav bar. Has no effect when max-height is set',
      'max-height': 'Maximum table height. Numbers are in px; rows scroll inside the table when they exceed it, and the header stays at the top'
    },
    'table-column': {
      prop: `field's name`,
      label: `column's label`,
      width: `column's width`,
      align: 'Alignment of the header and cells; centered by default'
    },
    progress: {
      type: `progress bar's type`,
      size: `circle progress bar's size (available when type is circle)`,
      percent: 'percentage of the progress',
      color: `progress bar's color`,
      arrow: 'show the scrolling arrows (line bar only)'
    },
    badge: {
      type: `badge's type`,
      'is-dot': 'display as a little dot,\nwithout value',
      value: 'displayed value',
      'is-new': 'Shows the NEW! mark. Takes precedence over value and is hidden when is-dot is set'
    },
    card: {
      image: `card's banner`,
      avatar: `card's avatar`,
      nickname: `card's nickname`,
      title: `card's title`,
      content: `card's content`,
      aspect: 'Cover aspect ratio: short is 700:440, middle is 1:1, long is 692:904. Any number (width / height) also works'
    },
    collapse: {
      'v-model': 'binding value, currently active panel(s)',
      accordion: 'accordion mode',
      plain: 'plain collapse'
    },
    'collapse-item': {
      title: `panel's title`,
      name: 'unique identification',
      disabled: 'disabled panel',
      icon: `icon name shown left of the title`
    },
    tooltip: {
      content: 'display content',
      placement: `tooltip's position`,
      visible: 'visibility of tooltip',
      disabled: 'disabled tooltip'
    },
    modal: {
      'v-model': 'binding value, visibility of modal',
      title: `modal's title`,
      mask: 'display modal mask',
      'mask-closable': 'closed by clicking the modal mask',
      closable: 'show a close button, disabled for fullscreen mode',
      fullscreen: 'fullscreen modal',
      'show-footer': `show modal's footer`,
      'show-cancel': 'show a cancel button',
      'cancel-text': `cancel button's text`,
      'cancel-text-default': 'Cancel',
      'confirm-text': `confirm button's text`,
      'confirm-text-default': 'OK',
      'title-en': 'Small English label after the title, such as GENERAL',
      well: 'Places the body in a dark rounded well. When false, the body sits directly on the dialog',
      scroll: 'Wraps the body in z-scrollbar. When false, the body fills the remaining height and handles its own scrolling',
      teleport: 'Moves the dialog element elsewhere in the DOM. Pass a selector such as body. An open dialog is always in the browser top layer, so this is not needed for stacking',
      inline: 'Embeds the dialog in the page: renders in place and fills its parent, without mask, enter animation, scroll lock, focus management or Esc to close',
      'escape-fallback': 'When nothing has focus, the topmost dialog responds to Esc',
      width: 'Dialog width; numbers are in px'
    },
    drawer: {
      'v-model': 'binding value, visibility of drawer',
      title: `drawer's title`,
      mask: 'display drawer mask',
      'mask-closable': 'closed by clicking the drawer mask',
      closable: 'show a close button, disabled for fullscreen mode',
      fullscreen: 'fullscreen drawer',
      'show-footer': `show drawer's footer`,
      'show-cancel': 'show a cancel button',
      'cancel-text': `cancel button's text`,
      'cancel-text-default': 'Cancel',
      'confirm-text': `confirm button's text`,
      'confirm-text-default': 'OK',
      'title-en': 'Small English label after the title, such as GENERAL',
      inline: 'Embeds the dialog in the page: renders in place and fills its parent, without mask, enter animation, scroll lock, focus management or Esc to close',
      teleport: 'Moves the dialog element elsewhere in the DOM. Pass a selector such as body. An open dialog is always in the browser top layer, so this is not needed for stacking',
      well: 'Places the body in a dark rounded well. When false, the body sits directly on the dialog',
      'escape-fallback': 'When nothing has focus, the topmost dialog responds to Esc',
      scroll: 'Wraps the body in z-scrollbar. When false, the body fills the remaining height and handles its own scrolling',
      width: 'Drawer width; numbers are in px'
    },
    scrollbar: {
      fixed: `whether to display the scrollbar when the content\ndoesn't overflow the container, allow to\nset the x axis scrollbar or y axis scrollbar separately`,
      'hide-scroll': 'hiding the scrollbar, the priority is over than fixed',
      resizable: `is the container's size changeable? if not,\nset to false to optimize performance of scrollbar`
    },
    backtop: {
      target: 'the target that triggered scroll',
      'visible-height': `the minimum scroll height value to show the button`,
      right: 'right distance',
      bottom: 'bottom distance'
    },
    pattern: {
      type: `pattern's type`
    },
    marquee: {
      fixed: 'Cover the whole window behind the page (site background); by default it fills the nearest positioned parent',
      paused: 'Pause the scrolling bands, e.g. while a fullscreen dialog covers them'
    },
    bangboo: {
      size: 'height; numbers are in px, 80px if omitted',
      color: 'body color: white for dark backgrounds, black for light ones',
      speed: 'speed multiplier, 1 (the in-game speed) if omitted',
      label: 'text for screen readers, e.g. "Loading"; screen readers skip the image if omitted'
    },
    'now-loading': {
      size: 'height; numbers are in px, 80px if omitted',
      color: 'color of the text and the Bangboo: white for dark backgrounds, black for light ones',
      bangboo: 'show the Bangboo; text only when false',
      speed: 'animation speed multiplier, 1 (the in-game speed) if omitted',
      label: 'text for screen readers; the locale\'s "Loading" if omitted'
    },
    fairy: {
      state: 'expression: normal, thinking or comforting',
      size: 'width and height; numbers are in px, 160px if omitted',
      simple: 'simple style, for small sizes such as avatars',
      interactive: 'glitch on hover or click',
      label: 'text for screen readers, e.g. "Fairy is thinking"; screen readers skip the image if omitted'
    },
    'radio-button': {
      'v-model': `binding value,
chosen radio's input value`,
      value: `radio input's value`,
      disabled: 'disabled radio',
      size: `radio's size`,
      name: `native radio input's name`,
      label: 'Text shown when the default slot is empty'
    },
    'checkbox-button': {
      'v-model': `binding value, checked
checkbox's input value`,
      value: `checkbox input's value`,
      disabled: 'disabled checkbox',
      size: `checkbox's size`,
      name: `native checkbox input's name`,
      indeterminate: `same as native
checkbox's indeterminate`,
      label: 'Text shown when the default slot is empty'
    },
    message: {
      message: 'Message text',
      type: 'Message type',
      placement: 'Where the message appears: top or bottom of the screen',
      icon: 'Icon on the left. true picks one by type; you can also pass info, warning or error; false hides it'
    }
  },
  slot: {
    'collapse-item': {
      default: `panel's content`,
      title: `panel's title`,
      extra: 'extra content right of the title, left of the fold button (clicking it does not toggle the panel)'
    },
    'tab-panel': {
      default: `tab-panel's content`,
      label: `tab-panel's title`
    },
    dropdown: {
      default: 'content of dropdown to attach the trigger listener',
      dropdown: 'content of dropdown menu, usually a z-dropdown-item element'
    },
    input: {
      prefix: `input's prefix content`,
      suffix: `input's suffix content`,
      prepend: 'content to prepend before input',
      append: 'content to append before input'
    },
    select: {
      default: 'option list',
      empty: 'content when there is no options'
    },
    'form-item': {
      default: `form-item's content`,
      label: `form-item's label`,
      hint: 'Custom hint content',
      error: 'Custom error content'
    },
    table: {
      empty: 'displayed content when there is no data'
    },
    'table-column': {
      default: 'customized content for table column, the scoped parameter is { row, column, index }',
      header: 'customized content for table header, the scoped parameter is { column }'
    },
    tooltip: {
      default: 'content of tooltip to attach the trigger listener',
      content: `tooltip's display content`
    },
    modal: {
      default: `modal's content`,
      title: `modal's title`,
      footer: `modal's footer`
    },
    drawer: {
      default: `drawer's content`,
      title: `drawer's title`,
      footer: `drawer's footer`
    },
    scrollbar: {
      default: 'Content inside the scroll area'
    },
    button: {
      default: 'Button text'
    },
    link: {
      default: 'Link text'
    },
    collapse: {
      default: 'z-collapse-item elements'
    },
    menu: {
      default: 'z-menu-item elements'
    },
    'menu-item': {
      default: 'Item content; falls back to title'
    },
    badge: {
      default: 'Content the badge is attached to'
    },
    tabs: {
      default: 'z-tab-panel elements'
    },
    radio: {
      default: 'Option text; falls back to label'
    },
    'radio-group': {
      default: 'z-radio or z-radio-button elements'
    },
    'radio-button': {
      default: 'Option text; falls back to label'
    },
    checkbox: {
      default: 'Option text; falls back to label'
    },
    'checkbox-group': {
      default: 'z-checkbox or z-checkbox-button elements'
    },
    'checkbox-button': {
      default: 'Option text; falls back to label'
    },
    option: {
      default: 'Option content; falls back to label'
    },
    'dropdown-item': {
      default: 'Item content'
    },
    card: {
      default: 'Custom content below the card text'
    },
    message: {
      default: 'Custom message content, such as text with an icon'
    },
    progress: {
      default: 'Content in the middle of the circle'
    },
    form: {
      default: 'z-form-item elements'
    },
    pattern: {
      default: 'Content shown on top of the pattern'
    }
  },
  event: {
    menu: {
      change: 'callback function when menu is activated',
      'change-params': 'name of activated menu'
    },
    tabs: {
      change: 'callback function when tab is activated',
      'change-params': 'name of activated tab'
    },
    dropdown: {
      command: 'triggers when dropdown-item is clicked',
      'command-params': `dropdown-item's command`,
      trigger: 'triggers when dropdown menu appears/disappears',
      'trigger-params': 'true when it appears, and false otherwise'
    },
    pagination: {
      change: 'triggers when current page number changed',
      'change-params': 'new current page number'
    },
    radio: {
      change: 'triggers when radio selected',
      'change-params': `value of chosen radio's input value`
    },
    'radio-group': {
      change: 'triggers when radio selected',
      'change-params': `value of chosen radio's input value`
    },
    checkbox: {
      change: 'triggers when checkbox checked',
      'change-params': `value of checked checkbox's input value`
    },
    'checkbox-group': {
      change: 'triggers when checkbox checked',
      'change-params': `value of checked checkbox's input value`
    },
    input: {
      blur: 'input blurs',
      focus: 'input focus',
      change: `input's content changed`,
      input: `input's value changed`,
      clear: 'click the clear button'
    },
    textarea: {
      blur: 'textarea blurs',
      focus: 'textarea focus',
      change: `textarea's content changed`,
      input: `textarea's value changed`
    },
    select: {
      change: 'triggers when the value changed',
      'change-params': 'current selected value',
      clear: 'click the clear button'
    },
    switch: {
      change: 'triggers when value changed',
      'change-params': 'new current value'
    },
    slider: {
      change: 'triggers when value changed',
      'change-params': 'new current value',
      'input-params': 'current value',
      input: 'Emitted while the value changes during dragging'
    },
    collapse: {
      change: 'triggers when active panel(s) changed',
      'change-params': 'activated panel(s)'
    },
    modal: {
      open: 'triggers when modal opened',
      close: 'triggers when modal closed, triggered by close button or modal mask',
      cancel: 'triggers when modal canceled',
      confirm: 'triggers when modal confirmed',
      closed: 'Emitted after the leave animation finishes and the page scroll is unlocked'
    },
    drawer: {
      open: 'triggers when drawer opened',
      close: 'triggers when drawer closed, triggered by close button or drawer mask',
      cancel: 'triggers when drawer canceled',
      confirm: 'triggers when drawer confirmed',
      closed: 'Emitted after the leave animation finishes and the page scroll is unlocked'
    },
    form: {
      submit: 'Emitted when the form is submitted (for example by pressing Enter). The native submission is prevented'
    },
    button: {
      click: 'Triggers when the button is clicked'
    },
    link: {
      click: 'Triggers when the link is clicked; not emitted when disabled or when href is set'
    },
    'radio-button': {
      change: 'triggers when radio selected',
      'change-params': `value of chosen radio's input value`
    },
    'checkbox-button': {
      change: 'triggers when checkbox checked',
      'change-params': `value of checked checkbox's input value`
    },
    message: {
      loop: 'Triggers when the text is too long and scrolls; the parameter is the time in ms for one pass, which useMessage adds to the display time'
    }
  },
  option: {
    confirm: {
      title: 'title. In dialog it goes in the title bar; in band it is the main line and message becomes the grey detail line',
      message: 'message text, or a render function returning a VNode',
      type: 'style: band = full-width banner, dialog = dialog with a title bar',
      confirmText: 'confirm button text',
      cancelText: 'cancel button text',
      'confirmText-default': 'Confirm',
      'cancelText-default': 'Cancel',
      showCancel: 'whether to show the cancel button; false = confirm only',
      danger: 'dangerous action: red check on the confirm button, focus starts on cancel',
      checkbox: 'checkbox row text; no row when omitted',
      checked: 'initial state of the checkbox',
      onCheck: 'called with the final checkbox state when the dialog closes (both confirm and cancel)',
      width: 'dialog width, same as z-modal width',
      customClass: 'class added to the dialog root element',
      maskClosable: 'whether clicking the mask closes it (closing = cancel)'
    },
    wipe: {
      text: 'text on the center band; without it only the band shows',
      color: 'color of the first chevron layer; the second and third layers are it darkened to 50% and 25%',
      onCovered: 'called once the screen is fully covered, to swap the page underneath; the reveal waits for the Promise it returns'
    },
    message: {
      message: 'message text',
      type: 'message type',
      duration: 'display duration, millisecond',
      icon: 'Icon on the left. true picks one by type; you can also name one; false hides it. When unset, text messages show an icon and custom content does not',
      placement: 'Where the message appears',
      key: 'Identifies the same message: repeated calls restart the timer instead of stacking',
      customClass: 'Class added to the message root element',
      onClose: 'Called after the message closes and is removed from the page'
    }
  },
  method: {
    confirm: {
      close: 'closes every open confirm, each resolving as cancelled (false), e.g. confirm.close()'
    },
    message: {
      warning: 'display a warning message, same with message options',
      error: 'display an error message, same with message options'
    },
    textarea: {
      focus: 'Focuses the textarea',
      blur: 'Removes focus from the textarea',
      textarea: 'The native textarea element'
    },
    input: {
      focus: 'Focuses the input',
      blur: 'Removes focus from the input',
      input: 'The native input element',
      textarea: 'The native textarea element when type is textarea'
    },
    scrollbar: {
      scrollTarget: 'The element that scrolls; pass it to the target of z-backtop'
    },
    dropdown: {
      open: 'Opens the dropdown',
      close: 'Closes the dropdown',
      highlight: 'Marks an item: first, last, next, prev or initial'
    }
  },
  guide: {
    usage: {
      title: 'Imports and Types',
      partial: 'Registering some components',
      sfc: 'Importing in a single-file component',
      types: 'TypeScript',
      layers: 'Tailwind'
    },
    theming: {
      title: 'Theming',
      global: 'Global override',
      scoped: 'Scoped override',
      tokens: 'Variables'
    },
    nuxt: {
      title: 'Nuxt',
      config: 'nuxt.config.ts',
      plugin: 'plugins/zui.client.ts',
      ssr: 'Server-side rendering'
    },
    browser: {
      title: 'Browser Support'
    },
    ai: {
      title: 'AI',
      llms: 'llms.txt',
      'llms-links': '<ul><li><a href="en/llms.txt" target="_blank">llms.txt</a></li><li><a href="en/llms-full.txt" target="_blank">llms-full.txt</a></li><li><a href="en/components/button.md" target="_blank">components/button.md</a></li></ul>',
      package: 'Files in the npm package'
    }
  }
}
