import 'vitest-browser-vue'

const style = document.createElement('style')
style.textContent = '*, *::before, *::after { box-sizing: border-box; } body { margin: 0; background: #000; }'
document.head.appendChild(style)
