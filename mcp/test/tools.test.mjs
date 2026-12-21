import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loadData, findEntry } from '../src/data.mjs'
import { listComponents, getComponent, getExample, getThemeTokens, validateUsage } from '../src/tools.mjs'

const data = loadData()
const check = (code) => validateUsage(data, { code }).data.issues

test('按各种写法找到组件', () => {
  for (const name of ['ZButton', 'z-button', 'button', 'Button']) assert.equal(findEntry(data, name)?.name, 'ZButton')
  assert.equal(findEntry(data, 'z-checkbox-group')?.name, 'ZCheckboxGroup')
  assert.equal(findEntry(data, 'useMessage')?.name, 'useMessage')
  assert.equal(findEntry(data, 'nothing'), undefined)
})

test('list_components 列出全部组件和函数', () => {
  const { data: rows } = listComponents(data)
  assert.equal(rows.length, data.components.length + data.functions.length)
  assert.ok(rows.some((r) => r.tag === 'z-select'))
})

test('get_component 返回整页文档，找不到时报错', () => {
  const ok = getComponent(data, { name: 'select' })
  assert.match(ok.text, /Select Attributes/)
  assert.match(ok.text, /```vue/)
  assert.equal(getComponent(data, { name: 'z-foo' }).isError, true)
  assert.match(getComponent(data, { name: 'select', lang: 'en' }).text, /# Select/)
})

test('get_example 按关键词筛选', () => {
  const hit = getExample(data, { component: 'input', query: 'clearable' })
  assert.ok(hit.data.length >= 1)
  assert.ok(hit.data.every((x) => /clearable/i.test(x.code + x.title + x.name)))
  assert.match(getExample(data, { component: 'input', query: 'zzzz' }).text, /没有和/)
})

test('get_theme_tokens 按名字筛选', () => {
  const { data: tokens } = getThemeTokens(data, { filter: 'color' })
  assert.ok(tokens.length > 0)
  assert.ok(tokens.every((t) => t.name.includes('color')))
})

test('validate_usage：正确的写法不报', () => {
  assert.deepEqual(check(`<z-button type="primary" size="small" @click="save">保存</z-button>
<z-select v-model="v" clearable placeholder="请选择"><z-option value="1" label="一" /></z-select>
<ZInput v-model="text" class="w" data-id="x" aria-label="名称" />
<z-dropdown><span>更多</span><template #dropdown><z-dropdown-item command="a">A</z-dropdown-item></template></z-dropdown>`), [])
})

test('validate_usage：不存在的组件和 Element Plus 组件', () => {
  const issues = check('<el-button>a</el-button>\n<z-dialog v-model="open"></z-dialog>\n<z-buton></z-buton>')
  assert.equal(issues.length, 3)
  assert.match(issues[0].message, /z-button/)
  assert.match(issues[1].message, /z-modal/)
  assert.match(issues[2].message, /z-button/)
  assert.deepEqual(issues.map((i) => i.line), [1, 2, 3])
})

test('validate_usage：可选值、字符串 false、不存在的属性', () => {
  const issues = check('<z-button type="text" size="default" disabled="false" foo="1">a</z-button>')
  const msgs = issues.map((i) => i.message).join('\n')
  assert.match(msgs, /type 不能是 "text"/)
  assert.match(msgs, /z-link/)
  assert.match(msgs, /size 不能是 "default"/)
  assert.match(msgs, /disabled="false"/)
  assert.match(msgs, /没有 foo 属性/)
})

test('validate_usage：Element Plus 的表单校验和多选', () => {
  const msgs = check('<z-form :model="form" :rules="rules"><z-form-item prop="name"><z-input v-model="form.name" /></z-form-item></z-form>\n<z-select multiple v-model="v" />')
    .map((i) => i.message).join('\n')
  assert.match(msgs, /没有校验/)
  assert.match(msgs, /只支持单选/)
})

test('validate_usage：v-model、事件和插槽', () => {
  const msgs = check('<z-card v-model="x" @select="f"><template #header>h</template></z-card>').map((i) => i.message).join('\n')
  assert.match(msgs, /不支持 v-model/)
  assert.match(msgs, /不会触发 select/)
  assert.match(msgs, /没有 header 插槽/)
})

test('validate_usage：整个 .vue 文件按原文行号报告', () => {
  const issues = check('<script setup>\nconst a = 1\n</script>\n\n<template>\n  <div>\n    <z-buton />\n  </div>\n</template>')
  assert.equal(issues.length, 1)
  assert.equal(issues[0].line, 7)
})
