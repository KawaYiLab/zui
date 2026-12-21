import { parse, NodeTypes } from '@vue/compiler-dom'
import { closest } from './data.mjs'

const camel = (s) => s.replace(/-(\w)/g, (_, c) => c.toUpperCase())
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

const PASSTHROUGH = new Set(['class', 'style', 'id', 'key', 'ref', 'is', 'role', 'title', 'tabindex', 'slot', 'lang', 'dir', 'hidden', 'name', 'type', 'for', 'href', 'target', 'rel'])
const DOM_EVENTS = new Set('click dblclick mousedown mouseup mouseenter mouseleave mouseover mouseout mousemove contextmenu keydown keyup keypress focus blur focusin focusout input change submit scroll wheel touchstart touchend touchmove pointerdown pointerup pointerenter pointerleave pointermove animationend transitionend'.split(' '))

const EL_MAP = {
  'el-dialog': 'z-modal', 'el-tab-pane': 'z-tab-panel', 'el-message-box': 'useConfirm()', 'el-dropdown-menu': 'z-dropdown 的 #dropdown 插槽'
}
const ALIASES = { 'z-dialog': 'z-modal', 'z-tab-pane': 'z-tab-panel', 'z-dropdown-menu': 'z-dropdown 的 #dropdown 插槽' }

const EL_PROPS = {
  'z-button': { text: 'button-text', link: 'button-text', bg: 'button-text' },
  'z-input': { 'show-password': 'show-password', 'show-word-limit': null },
  'z-select': { multiple: 'select-multiple', 'collapse-tags': 'select-multiple', remote: null, 'remote-method': null, 'allow-create': null },
  'z-form': { model: 'form-rules', rules: 'form-rules' },
  'z-form-item': { prop: 'form-rules', rules: 'form-rules' },
  'z-modal': { visible: 'modal-visible', 'append-to-body': 'modal-teleport', 'before-close': null, 'destroy-on-close': null },
  'z-drawer': { visible: 'modal-visible', 'append-to-body': 'modal-teleport', size: 'drawer-size' },
  'z-table-column': { type: 'table-type', sortable: null },
  'z-tooltip': { effect: null, 'raw-content': null }
}

const MSG = {
  zh: {
    elTag: (tag, to) => `<${tag}> 是 Element Plus 的组件，zui 里用 ${to}`,
    alias: (tag, to) => `zui 没有 <${tag}>，用 ${to}`,
    unknownTag: (tag, near) => `zui 没有 <${tag}> 组件${near.length ? `，是不是 ${near.map((n) => `<${n}>`).join('、')}？` : ''}`,
    unknownProp: (tag, prop, near) => `<${tag}> 没有 ${prop} 属性，会作为普通 HTML 属性落到根元素上，不起作用${near.length ? `；相近的有 ${near.join('、')}` : ''}`,
    badValue: (tag, prop, value, values) => `<${tag}> 的 ${prop} 不能是 "${value}"，可选值：${values.join(' / ')}`,
    stringFalse: (tag, prop) => `<${tag}> 的 ${prop}="false" 是字符串，组件会当成 true；要关掉就写 :${prop}="false" 或者不写`,
    noModel: (tag) => `<${tag}> 不支持 v-model`,
    noModelArg: (tag, arg) => `<${tag}> 没有 ${arg} 属性，v-model:${arg} 不起作用`,
    unknownEvent: (tag, ev, events) => `<${tag}> 不会触发 ${ev} 事件${events.length ? `，它的事件有：${events.join('、')}` : ''}`,
    unknownSlot: (tag, slot, slots) => `<${tag}> 没有 ${slot} 插槽${slots.length ? `，可用的插槽：${slots.join('、')}` : ''}`,
    hint: {
      'button-text': 'zui 没有文字按钮，用 <z-link>',
      'show-password': 'type="password" 的 z-input 自带显示/隐藏密码的按钮，不用加 show-password',
      'select-multiple': 'ZSelect 目前只支持单选；多选用 z-checkbox-group',
      'form-rules': 'ZForm 没有校验，model 和 rules 不起作用；自己校验，把错误文字传给 z-form-item 的 error',
      'modal-visible': '打开和关闭用 v-model',
      'modal-teleport': '要把弹窗移到 body 下用 teleport="body"',
      'drawer-size': '抽屉宽度用 width',
      'table-type': 'ZTable 没有选择列和序号列'
    }
  },
  en: {
    elTag: (tag, to) => `<${tag}> is an Element Plus component; in zui use ${to}`,
    alias: (tag, to) => `zui has no <${tag}>; use ${to}`,
    unknownTag: (tag, near) => `zui has no <${tag}> component${near.length ? `. Did you mean ${near.map((n) => `<${n}>`).join(', ')}?` : ''}`,
    unknownProp: (tag, prop, near) => `<${tag}> has no ${prop} prop; it falls through to the root element as a plain HTML attribute and does nothing${near.length ? `. Similar: ${near.join(', ')}` : ''}`,
    badValue: (tag, prop, value, values) => `${prop} on <${tag}> cannot be "${value}". Accepted: ${values.join(' / ')}`,
    stringFalse: (tag, prop) => `${prop}="false" on <${tag}> is a string, so the component treats it as true. Write :${prop}="false" or leave it out`,
    noModel: (tag) => `<${tag}> does not support v-model`,
    noModelArg: (tag, arg) => `<${tag}> has no ${arg} prop, so v-model:${arg} does nothing`,
    unknownEvent: (tag, ev, events) => `<${tag}> never emits ${ev}${events.length ? `. Its events: ${events.join(', ')}` : ''}`,
    unknownSlot: (tag, slot, slots) => `<${tag}> has no ${slot} slot${slots.length ? `. Available: ${slots.join(', ')}` : ''}`,
    hint: {
      'button-text': 'zui has no text button; use <z-link>',
      'show-password': 'A z-input with type="password" already has a show/hide button; show-password is not needed',
      'select-multiple': 'ZSelect is single-select only; use z-checkbox-group for multiple choices',
      'form-rules': 'ZForm has no validation, so model and rules do nothing. Validate yourself and pass the message to error on z-form-item',
      'modal-visible': 'Open and close it with v-model',
      'modal-teleport': 'Use teleport="body" to move the dialog under body',
      'drawer-size': 'Set the drawer width with width',
      'table-type': 'ZTable has no selection or index columns'
    }
  }
}

function extractTemplate(code) {
  const trimmed = code.trim()
  const isSfc = /<script[\s>]|<style[\s>]/.test(code) || (/^<template(\s+lang="[^"]*")?>/.test(trimmed) && trimmed.endsWith('</template>'))
  const open = code.match(/<template(\s[^>]*)?>/)
  if (!isSfc || !open) return { source: code, lineOffset: 0 }
  const start = open.index + open[0].length
  const end = code.lastIndexOf('</template>')
  if (end < start) return { source: code, lineOffset: 0 }
  return { source: code.slice(start, end), lineOffset: code.slice(0, start).split('\n').length - 1 }
}

export function validateUsage(data, { code, lang = 'zh' }) {
  const m = MSG[lang] ?? MSG.zh
  const byTag = new Map(data.components.map((c) => [c.tag, c.meta]))
  const tags = [...byTag.keys()]
  const issues = []
  const { source, lineOffset } = extractTemplate(code)
  let ast
  try {
    ast = parse(source, { comments: false })
  } catch (err) {
    return { text: `${lang === 'en' ? 'Template parse error' : '模板解析失败'}：${err.message}`, isError: true, data: { issues: [] } }
  }
  const add = (level, node, message) => issues.push({ level, line: node.loc.start.line + lineOffset, message })

  const checkProp = (node, tag, meta, rawName, staticValue, isStatic) => {
    const name = camel(rawName)
    const prop = meta.props.find((p) => p.name === name)
    const elHint = EL_PROPS[tag]?.[kebab(rawName)]
    if (!prop) {
      if (elHint !== undefined) {
        add('error', node, m.unknownProp(tag, rawName, []) + (elHint ? `。${m.hint[elHint]}` : ''))
        return
      }
      if (PASSTHROUGH.has(rawName) || rawName.startsWith('data-') || rawName.startsWith('aria-')) return
      const near = closest(meta.props.map((p) => kebab(p.name)), kebab(rawName), 2)
      add('warning', node, m.unknownProp(tag, rawName, near))
      return
    }
    if (!isStatic) return
    if (prop.values && !prop.values.includes(staticValue)) {
      const hint = elHint ? `。${m.hint[elHint]}` : tag === 'z-button' && name === 'type' && staticValue === 'text' ? `。${m.hint['button-text']}` : ''
      add('error', node, m.badValue(tag, rawName, staticValue, prop.values) + hint)
    } else if (prop.type === 'boolean' && staticValue === 'false') {
      add('warning', node, m.stringFalse(tag, rawName))
    }
  }

  const visit = (node, parent) => {
    if (node.type !== NodeTypes.ELEMENT) return
    const raw = node.tag
    const tag = /^Z[A-Z]/.test(raw) ? 'z-' + kebab(raw.slice(1)) : raw
    if (tag.startsWith('el-')) {
      const to = EL_MAP[tag] ?? (byTag.has('z-' + tag.slice(3)) ? `<z-${tag.slice(3)}>` : null)
      add('error', node, m.elTag(tag, to ?? '?'))
    } else if (tag.startsWith('z-') && !byTag.has(tag)) {
      if (ALIASES[tag]) add('error', node, m.alias(tag, ALIASES[tag]))
      else add('error', node, m.unknownTag(tag, closest(tags, tag, 3)))
    } else if (byTag.has(tag)) {
      const meta = byTag.get(tag)
      const events = meta.events.map((e) => e.name)
      for (const p of node.props) {
        if (p.type === NodeTypes.ATTRIBUTE) {
          checkProp(p, tag, meta, p.name, p.value?.content ?? '', true)
        } else if (p.type === NodeTypes.DIRECTIVE) {
          const arg = p.arg && p.arg.isStatic ? p.arg.content : null
          if (p.name === 'bind' && arg) checkProp(p, tag, meta, arg, null, false)
          else if (p.name === 'model') {
            const target = arg ?? 'modelValue'
            if (!meta.props.some((x) => x.name === camel(target))) add('error', p, arg ? m.noModelArg(tag, arg) : m.noModel(tag))
          } else if (p.name === 'on' && arg) {
            const ev = arg.startsWith('update:') ? 'update:' + camel(arg.slice(7)) : arg
            if (!events.includes(ev) && !events.includes(camel(ev)) && !DOM_EVENTS.has(ev)) {
              add('warning', p, m.unknownEvent(tag, arg, events.filter((e) => !e.startsWith('update:'))))
            }
          }
        }
      }
      for (const child of node.children) {
        if (child.type !== NodeTypes.ELEMENT || child.tag !== 'template') continue
        const slot = child.props.find((p) => p.type === NodeTypes.DIRECTIVE && p.name === 'slot')
        const name = slot?.arg?.isStatic ? slot.arg.content : null
        if (name && meta.slots.length && !meta.slots.some((s) => s.name === name)) {
          add('warning', child, m.unknownSlot(tag, name, meta.slots.map((s) => s.name)))
        }
      }
    }
    for (const child of node.children ?? []) visit(child, node)
  }
  for (const child of ast.children) visit(child, null)

  const errors = issues.filter((i) => i.level === 'error').length
  const warnings = issues.length - errors
  const summary = lang === 'en'
    ? (issues.length ? `${errors} error(s), ${warnings} warning(s)` : 'No problems found')
    : (issues.length ? `${errors} 个错误，${warnings} 个提醒` : '没有发现问题')
  const lines = issues.map((i) => `- ${lang === 'en' ? 'line' : '第'} ${i.line}${lang === 'en' ? '' : ' 行'} [${i.level}] ${i.message}`)
  return { text: [summary, ...lines].join('\n'), data: { errors, warnings, issues } }
}
