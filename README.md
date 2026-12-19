# Zui

Zui一套模仿绝区零ui界面的 Vue 3 组件库。fork自 [ChrisChan13/zenless-ui](https://github.com/ChrisChan13/zenless-ui)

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

组件不指定正文字体，沿用页面的字体；文档站用的游戏字体不随包发布。

也可以只引入用到的组件：`import { ZButton, useMessage } from '@kawayilab/zui'`。

## 改样式

组件的样式都在层叠层 `@layer zui` 里。页面里不分层的样式不管选择器多简单都排在它后面，覆盖组件样式不需要 `!important`：

```css
.my-toolbar .z-button {
  min-width: 120px;
}
```

如果页面自己的重置样式会碰到组件（例如 `* { box-sizing: border-box }`、`a { color: inherit }`），把它们放进比 `zui` 更低的层，并在最早加载的样式里写明顺序：

```css
@layer base, zui;

@layer base {
  a { color: inherit; }
}
```

颜色、动效时长、缓动和焦点环是 CSS 变量（`--z-color-primary`、`--z-text`、`--z-ease-out`、`--z-duration-base` 等，完整列表见 `packages/theme/tokens.scss`），在 `:root` 或任何祖先元素上改值就能换色：

```css
:root {
  --z-color-primary: #3a7bff;
}
.danger-zone {
  --z-text: #ffd5cc;
}
```

环的层厚、斜纹格子、彩色按钮的配方是按游戏数据在编译期算好的，不随这些变量变化。

在 Nuxt 中使用时，在 `.client.ts` 插件里注册，组件依赖浏览器环境。

## 本地开发

```bash
npm install
npm run dev        # 文档站
npm run build:lib  # 构建 npm 包，输出到 lib/，类型声明从源码生成到 types/
npm run typecheck  # 类型检查
npm test           # 组件测试（Vitest 浏览器模式 + axe-core），第一次先跑 npx playwright install chromium
```

源码是 TypeScript，组件之间通过 `zui` 和 `@src` 两个别名互相引用，配置见 `vite.config.js` 和 `tsconfig.json`。

## 参与贡献

- 问题和建议请提交 Issue。
- 也接受 Pull Request。合并方式是将改动应用到源仓库，再同步带回本仓库，因此 PR 本身会被关闭，而不是直接合并。

## 许可

代码以 [MIT](./LICENSE) 许可发布，保留上游的版权声明。

`packages/theme/assets/` 中的贴图取自《绝区零》客户端，`packages/theme/assets/fonts/impact.woff2` 为 Impact 字体的子集。它们的版权归各自的权利人所有，不在 MIT 许可范围内。
