# Zui

Zui一套模仿绝区零ui界面的 Vue 3 组件库。fork自 [ChrisChan13/zenless-ui](https://github.com/ChrisChan13/zenless-ui)

示例站点：[https://interk.net/zui/](https://interk.net/zui/)

## 安装

```bash
npm i @kawayilab/zui
```

需要 Vue 3.4 及以上版本。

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

在 Nuxt 中使用时，在 `.client.ts` 插件里注册，组件依赖浏览器环境。

## 本地开发

```bash
npm install
npm run dev        # 文档站
npm run build:lib  # 构建 npm 包，输出到 lib/
```

源码中组件之间通过 `zui` 和 `@src` 两个别名互相引用，配置见 `vite.config.js`。

## 参与贡献

- 问题和建议请提交 Issue。
- 也接受 Pull Request。合并方式是将改动应用到源仓库，再同步带回本仓库，因此 PR 本身会被关闭，而不是直接合并。

## 许可

代码以 [MIT](./LICENSE) 许可发布，保留上游的版权声明。

`packages/theme/assets/` 中的贴图取自《绝区零》客户端，`packages/theme/assets/fonts/impact.woff2` 为 Impact 字体的子集。它们的版权归各自的权利人所有，不在 MIT 许可范围内。
