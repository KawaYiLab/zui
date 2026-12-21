# Zui

Zui是一套模仿绝区零ui界面的 Vue 3 组件库。fork自 [ChrisChan13/zenless-ui](https://github.com/ChrisChan13/zenless-ui)

示例站点：[https://interk.net/zui/](https://interk.net/zui/)

## 安装

```bash
npm i @kawayilab/zui
```

需要 Vue 3.5 及以上版本。包里带类型声明，全局注册后模板里的 `<z-button>` 等组件也有属性提示和检查。

浏览器需要支持原生 `<dialog>` 和 Popover API：Chrome / Edge 114+、Firefox 125+、Safari 17+（iOS 17+）。不支持 iOS 16 及更早的 Safari，弹窗里的下拉菜单和提示条在这些浏览器上可能错位。

## 使用

在 `main.js` 中注册组件并引入样式：

```js
import { createApp } from 'vue'
import Zui from '@kawayilab/zui'
import '@kawayilab/zui/style.css'
import App from './App.vue'

createApp(App).use(Zui, { isBold: true }).mount('#app')
```

组件的样式按 `border-box` 计算尺寸，页面需要有全局样式 `*, *::before, *::after { box-sizing: border-box; }`。

组件样式都在 `@layer zui` 里，页面上不分层的样式总能覆盖它。项目用 Tailwind 这类分层样式时，在入口 CSS 的最前面声明图层顺序，把 `zui` 放在工具类之前，工具类才能覆盖组件样式：

```css
@layer theme, base, zui, components, utilities;
```

组件不指定正文字体，沿用页面的字体；文档站用的游戏字体不随包发布。

也可以只引入用到的组件：`import { ZButton, useMessage } from '@kawayilab/zui'`。

每个组件都导出属性和实例类型，命名同 Element Plus：`ButtonProps`、`ButtonInstance`、`InputInstance` 等。

## 给 AI 用

- 包里的 `docs/` 有每个组件的 Markdown 文档，内容和装的版本一致；`AGENTS.md` 写了用 zui 时要注意的约定。
- 文档站提供 [llms.txt](https://interk.net/zui/llms.txt) 和 [llms-full.txt](https://interk.net/zui/llms-full.txt)。

在 Nuxt 中使用时，在 `.client.ts` 插件里注册，组件依赖浏览器环境。

## 参与贡献

- 问题和建议请提交 Issue。
- 也接受 Pull Request。合并方式是将改动应用到源仓库，再同步带回本仓库，因此 PR 本身会被关闭，而不是直接合并。

## 许可

代码以 [MIT](./LICENSE) 许可发布，保留上游的版权声明。

`packages/theme/assets/` 中的贴图取自《绝区零》客户端，`packages/theme/assets/fonts/impact.woff2` 为 Impact 字体的子集。它们的版权归各自的权利人所有，不在 MIT 许可范围内。
