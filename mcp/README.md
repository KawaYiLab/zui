# @kawayilab/zui-mcp

[zui](https://interk.net/zui/) 组件库的 MCP 服务器，在本地运行。数据随包发布，版本和 zui 一致，回答不需要联网。

## 配置

还没有发布到 npm，先在本仓库里运行：

```bash
npm install
npm run data
claude mcp add zui -- node <仓库路径>/mcp/server.mjs
```

## 工具

| 工具 | 用途 |
| --- | --- |
| `list_components` | 组件和函数列表，标签名和用途 |
| `get_component` | 某个组件的完整文档：用法、示例、属性 / 插槽 / 事件 / 方法表 |
| `get_example` | 按组件和关键词取示例代码 |
| `get_theme_tokens` | CSS 变量和默认值 |
| `validate_usage` | 检查一段模板：不存在的组件和属性、写错的可选值、v-model 用错、照 Element Plus 习惯写的用法 |

每个工具都接受 `lang`：`zh`（默认）或 `en`。

## 开发

```bash
npm install
npm test
```

`npm test` 先用 `../scripts/build-docs.mjs` 生成 `data/zui-docs.json`，再跑工具测试和协议测试。
