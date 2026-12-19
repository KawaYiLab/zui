# Zui

Zui一套模仿绝区零ui界面的 Vue 3 组件库。fork自 [ChrisChan13/zenless-ui](https://github.com/ChrisChan13/zenless-ui)

示例站点：[https://interk.net/zui/](https://interk.net/zui/)

## 使用


本仓库直接以源码引用，不提供构建产物，也未发布到 npm。需要 Vue 3、Vite 和 Sass。导入路径沿用上游的 `zenless-ui`。

1. 把仓库作为 git 子模块放进项目：`git submodule add https://github.com/KawaYiLab/zui.git zui`，并安装依赖 `throttle-debounce` 和 `sass`。
2. 在 Vite 配置里加两个别名，并给 Sass 注入主题变量：
   
   ```js
   // vite.config.js
   import { fileURLToPath } from 'node:url'
   
   const r = (p) => fileURLToPath(new URL(p, import.meta.url))
   
   export default {
     resolve: {
       alias: {
         'zenless-ui': r('./zui/packages'),
         '@src': r('./zui/src')
       }
     },
     css: {
       preprocessorOptions: {
         scss: {
           additionalData: `@import 'zenless-ui/theme/var.scss';\n`,
           silenceDeprecations: ['import', 'global-builtin']
         }
       }
     }
   }
   ```
3. 注册组件：
   
   ```js
   import { createApp } from 'vue'
   import ZenlessUI from 'zenless-ui/index'
   import App from './App.vue'
   
   createApp(App).use(ZenlessUI, { isBold: true }).mount('#app')
   ```
4. 组件的样式按 `border-box` 计算尺寸，页面需要有全局样式 `*, *::before, *::after { box-sizing: border-box; }`。

Nuxt 的写法相同，别名放在 `vite.resolve.alias`，插件在 `.client.ts` 中注册。


## 参与贡献

- 问题和建议请提交 Issue。
- 也接受 Pull Request。合并方式是将改动应用到源仓库，再同步带回本仓库，因此 PR 本身会被关闭，而不是直接合并。

## 许可

代码以 [MIT](./LICENSE) 许可发布，保留上游的版权声明。

`packages/theme/assets/` 中的贴图取自《绝区零》客户端，`packages/theme/assets/fonts/impact.woff2` 为 Impact 字体的子集。它们的版权归各自的权利人所有，不在 MIT 许可范围内。
