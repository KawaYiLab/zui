#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/server'
import { StdioServerTransport } from '@modelcontextprotocol/server/stdio'
import * as z from 'zod'
import { loadData } from './src/data.mjs'
import { listComponents, getComponent, getExample, getThemeTokens, validateUsage } from './src/tools.mjs'

const data = loadData()
const server = new McpServer({ name: 'zui', version: data.version })

const lang = z.enum(['zh', 'en']).optional().describe('Language of the answer: zh (default) or en')
const reply = ({ text, isError }) => ({ content: [{ type: 'text', text }], ...(isError ? { isError: true } : {}) })
const readOnly = { readOnlyHint: true, openWorldHint: false }

server.registerTool('list_components', {
  title: 'List zui components',
  description: 'List every zui (Vue 3) component and function with its tag and what it is for. Call this first to find the right component.',
  inputSchema: z.object({ lang }),
  annotations: readOnly
}, async (args) => reply(listComponents(data, args)))

server.registerTool('get_component', {
  title: 'Get a zui component',
  description: 'Full docs of one zui component: usage, examples and the API tables (props, slots, events, exposed methods). Accepts ZButton, z-button or button; also useMessage, useConfirm and useWipe.',
  inputSchema: z.object({ name: z.string().describe('Component or function name, e.g. ZSelect, z-select, select, useMessage'), lang }),
  annotations: readOnly
}, async (args) => reply(getComponent(data, args)))

server.registerTool('get_example', {
  title: 'Get zui example code',
  description: 'Example code (complete Vue SFCs) for a zui component. Use query to narrow it down, e.g. clearable, size, disabled.',
  inputSchema: z.object({
    component: z.string().describe('Component name, e.g. ZInput or input'),
    query: z.string().optional().describe('Words to match against example titles and code'),
    lang
  }),
  annotations: readOnly
}, async (args) => reply(getExample(data, args)))

server.registerTool('get_theme_tokens', {
  title: 'Get zui theme tokens',
  description: 'CSS variables (--z-*) that theme zui at runtime, with their default values. Use filter to narrow by name, e.g. color or duration.',
  inputSchema: z.object({ filter: z.string().optional().describe('Substring of the variable name'), lang }),
  annotations: readOnly
}, async (args) => reply(getThemeTokens(data, args)))

server.registerTool('validate_usage', {
  title: 'Check zui template usage',
  description: 'Check a Vue template (or a whole .vue file) against the zui component APIs. Reports unknown components and props, invalid prop values, v-model on components without it, unknown events and slots, and Element Plus habits that do nothing in zui. Run it on code you wrote before showing it.',
  inputSchema: z.object({ code: z.string().describe('Template markup or a whole .vue file'), lang }),
  annotations: readOnly
}, async (args) => reply(validateUsage(data, args)))

await server.connect(new StdioServerTransport())
