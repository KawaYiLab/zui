# AGENTS.md

写给编程助手看的说明。分两部分：在别的项目里用 zui，和在这个仓库里改 zui。第一部分可以直接复制到自己项目的 AGENTS.md 里。

## 在项目里用 zui

zui 是仿《绝区零》界面的 Vue 3 组件库，包名 `@kawayilab/zui`，需要 Vue 3.5 及以上。

- 先查文档再写代码：`node_modules/@kawayilab/zui/docs/` 里每个组件一份 Markdown（`docs/components/button.md`），英文在 `docs/en/`。网上的版本：https://interk.net/zui/llms.txt。
- 注册：`app.use(Zui)`，并引入 `@kawayilab/zui/style.css`；也可以 `import { ZButton } from '@kawayilab/zui'` 单独引入。每个组件都导出属性类型和实例类型，如 `ButtonProps`、`InputInstance`。
- 组件标签都以 `z-` 开头：`<z-button>`、`<z-select>`、`<z-modal>`。属性在模板里用短横线写法（`empty-text`）。
- 尺寸 `size` 只有 `extra`、`large`、`small`、`mini`，不传就是默认尺寸，没有 `default` 和 `medium`。
- 颜色 `type`（按钮、徽标）可选 `default`、`primary`、`success`、`danger`、`warning`、`info`，以及属性色 `ether`、`fire`、`electric`、`ice`、`physical`。
- 表单类组件、`z-modal`、`z-drawer`、`z-tabs`、`z-collapse`、`z-pagination` 都用 `v-model`。弹窗的开关也是 `v-model`，没有 `visible` 属性。
- 整页加载用 `z-now-loading`；列表加载下一页、空状态的插图用 `z-bangboo`，表示加载中时传 `label`。两个都默认白色，浅色底上传 `color="black"`。
- AI 对话里放 Fairy 用 `z-fairy`，生成回答时 `state` 传 `thinking`。光晕会画到 `size` 之外，做头像这样的小尺寸时加 `simple`。
- 消息提示和确认框是函数：`const message = useMessage()`、`const confirm = useConfirm()`。`await confirm({ title, message })` 得到 `true` 或 `false`。
- 和 Element Plus 不同的地方：
  - `z-form` 没有校验，`model`、`rules`、`prop` 都不起作用。自己校验，把错误文字传给 `z-form-item` 的 `error`。
  - `z-select` 只支持单选，多选用 `z-checkbox-group`。
  - 没有文字按钮，用 `z-link`。
  - `type="password"` 的 `z-input` 自带显示密码的按钮，不用加 `show-password`。
  - `z-table` 冻结表头有两种写法：跟着页面滚动用 `sticky`（传数字避开固定的导航栏），表格限高、在表格内滚动用 `max-height`。没有 `height` 属性。
  - 下拉菜单的选项写在 `z-dropdown` 的 `#dropdown` 插槽里，用 `z-dropdown-item`，没有 `z-dropdown-menu`。
- 组件样式都在 `@layer zui` 里。项目用 Tailwind 时，在入口 CSS 最前面写 `@layer theme, base, zui, components, utilities;`，工具类才能覆盖组件样式。
- 换色改 CSS 变量（`--z-color-primary` 等），写在 `:root` 或容器上，见 `docs/guide/theming.md`。
- 浏览器要求 Chrome / Edge 114+、Firefox 125+、Safari 17+。组件依赖浏览器环境，在 Nuxt 里只在客户端注册（`.client.ts` 插件），用到组件的地方包在 `<ClientOnly>` 里，或在 `routeRules` 里给页面设 `ssr: false`。

## 在这个仓库里改 zui

- 组件在 `packages/<组件>/`，公共代码在 `src/`。样式写在组件的 `.scss` 里，都在 `@layer zui` 中，不用 `scoped`，类名以 `z-` 开头。
- `/** */` 注释会进发布的类型声明，只写给使用者看的说明；游戏里的节点名、预制体名写在 `//` 注释里。
- 主题变量在 `packages/theme/tokens.scss`。只加组件里真有 `var(--z-…)` 读取的变量。
- 改了组件的属性、事件、插槽或暴露的方法之后：
  1. 运行 `npm run meta`，重新生成 `meta/components.json` 并提交。CI 会检查它和源码是否一致。
  2. 在 `examples/locale/lang/zh-cn.js` 和 `en.js` 里补说明：`attribute.<组件>.<属性>`、`slot.…`、`event.…`、`method.…`，组件名去掉 Z 写成短横线（`checkbox-group`）。文档站的 API 表、Markdown 文档和 MCP 都从这两处生成。
- 文档页的结构在 `examples/pages/<页面>.js`。每个示例是 `examples/demos/<页面>/<名字>.vue` 一个文件，网页上既渲染它，也显示它的源码；英文文字不同时另写 `<名字>.en.vue`。示例要分行时，每行用不带类名的 `<div>` 包起来。渲染的内容要和显示的源码不同时（请求真实数据、绑定文档站自己的滚动容器）另写 `<名字>.live.vue`（中英文共用）：网页渲染它，插槽里是 `<名字>.vue`，显示的源码仍是 `<名字>.vue`；源码里的数据要跟着渲染的内容变时，再用 `defineExpose` 暴露 `toSource(源码)`，返回换好数据的源码（见 `card`）。组件页和指南页只放标题、示例、代码和表格，不写说明文字，示例和代码片段里不写注释。示例里从 `@kawayilab/zui` 引入，和使用方的写法一样。
- `npm run dev` 本地看文档站，`npm test` 跑组件测试（第一次先 `npx playwright install chromium`），`npm run docs` 生成包里的 `docs/` 和 `web-types.json`。
- MCP 服务器在 `mcp/`，`cd mcp && npm install && npm test`。
