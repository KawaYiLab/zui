const CONTEXT_STYLE = [
  'letter-spacing',
  'word-spacing',
  'line-height',
  'padding-top',
  'padding-bottom',
  'font-family',
  'font-weight',
  'font-style',
  'font-size',
  'font-variant',
  'text-rendering',
  'text-transform',
  'tab-size',
  'width',
  'text-indent',
  'padding-left',
  'padding-right',
  'border-top-width',
  'border-bottom-width',
  'border-left-width',
  'border-right-width',
  'border-style',
  'box-sizing'
]

const HIDDEN_STYLE = `
  visibility:hidden !important;
  overflow:hidden !important;
  position:absolute !important;
  z-index:-1000 !important;
  top:0 !important;
  right:0 !important;
  height:auto !important;
  min-height:0 !important;
  max-height:none !important;
  white-space:pre-wrap !important;
  overflow-wrap:break-word !important;
  word-break:break-word;
`;

export default (target: HTMLTextAreaElement | null | undefined): number => {
  if (!target) return 0
  const style = window.getComputedStyle(target)
  if (style.display === 'none' || !target.offsetWidth) return 0
  const context = CONTEXT_STYLE.map((name) => `${name}:${style.getPropertyValue(name)}`).join(';')
  const mirror = document.createElement('div')
  mirror.setAttribute('style', `${context};${HIDDEN_STYLE}`)
  let text = target.value || target.placeholder || 'ZENLESS'
  if (text.endsWith('\n')) text += '​'
  mirror.textContent = text
  document.body.appendChild(mirror)
  const height = mirror.offsetHeight
  document.body.removeChild(mirror)
  return height
}
