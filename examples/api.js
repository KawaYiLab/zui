export const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
export const groupOf = (name) => kebab(name.replace(/^Z/, ''))
export const titleOf = (name) => name.replace(/^Z/, '').replace(/([a-z])([A-Z])/g, '$1 $2')

export const translator = (dict) => (key) => {
  const v = key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), dict)
  return typeof v === 'string' ? v : undefined
}

const MAX_VALUES = 12

function typeCell(item, localizedValues) {
  if (item.values) return { type: 'string', values: localizedValues ?? (item.values.length > MAX_VALUES ? '' : item.values.join(' / ')) }
  return { type: item.type, values: localizedValues ?? '' }
}

function defaultCell(item, localized) {
  if (localized) return localized
  if (item.default !== undefined) return item.default.replace(/^"(.*)"$/, "'$1'")
  if (item.type === 'boolean') return 'false'
  return ''
}

function eventParams(signature) {
  const m = signature.match(/^\(event: "[^"]*"(?:, )?(.*)\): void$/)
  return m ? m[1] : ''
}

export const internalProps = {
  ZRadio: ['mode', 'shape', 'indeterminate'],
  ZRadioGroup: ['mode', 'min', 'max'],
  ZRadioButton: ['indeterminate'],
  ZModal: ['mode']
}

export function componentApi(meta, t, name) {
  const c = meta.components.find((x) => x.name === name)
  if (!c) throw new Error(`meta 里没有组件 ${name}`)
  const g = groupOf(name)
  const hidden = internalProps[name] ?? []
  const attributes = c.props.filter((p) => !hidden.includes(p.name)).map((p) => {
    const prop = p.name === 'modelValue' ? 'v-model' : kebab(p.name)
    return {
      name: prop,
      desc: t(`attribute.${g}.${prop}`) ?? '',
      ...typeCell(p, t(`attribute.${g}.${prop}-values`)),
      default: defaultCell(p, t(`attribute.${g}.${prop}-default`)),
      required: !!p.required
    }
  })
  const slots = c.slots.map((s) => ({ name: s.name, desc: t(`slot.${g}.${s.name}`) ?? '' }))
  const events = c.events
    .filter((e) => !e.name.startsWith('update:'))
    .map((e) => ({
      name: e.name,
      desc: t(`event.${g}.${e.name}`) ?? '',
      params: t(`event.${g}.${e.name}-params`) ?? eventParams(e.signature)
    }))
  const methods = c.exposed.map((x) => ({ name: x.name, desc: t(`method.${g}.${x.name}`) ?? '', type: x.type }))
  return { name, tag: c.tag, title: titleOf(name), group: g, attributes, slots, events, methods }
}

export const functions = {
  useMessage: { options: 'MessageOptions', group: 'message', title: 'Message' },
  useConfirm: { options: 'ConfirmOptions', group: 'confirm', title: 'Confirm' },
  useWipe: { options: 'WipeOptions', group: 'wipe', title: 'Wipe' }
}

export function functionApi(meta, t, dict, name) {
  const f = functions[name]
  const options = meta.options[f.options].map((o) => ({
    name: o.name,
    desc: t(`option.${f.group}.${o.name}`) ?? '',
    ...typeCell(o, t(`option.${f.group}.${o.name}-values`)),
    default: defaultCell({ ...o, type: o.type }, t(`option.${f.group}.${o.name}-default`)),
    required: !!o.required
  }))
  const methodKeys = Object.keys(dict?.method?.[f.group] ?? {})
  const methods = methodKeys.map((m) => ({ name: m, desc: t(`method.${f.group}.${m}`) ?? '' }))
  return { name, title: f.title, group: f.group, options, methods }
}

export function missingDocs(meta, t) {
  const out = []
  for (const c of meta.components) {
    const api = componentApi(meta, t, c.name)
    for (const [kind, rows] of [['attribute', api.attributes], ['slot', api.slots], ['event', api.events], ['method', api.methods]]) {
      for (const r of rows) if (!r.desc) out.push(`${kind}.${api.group}.${r.name}`)
    }
  }
  for (const name of Object.keys(functions)) {
    const api = functionApi(meta, t, null, name)
    for (const r of api.options) if (!r.desc) out.push(`option.${api.group}.${r.name}`)
  }
  return out
}
