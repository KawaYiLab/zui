import aiPage from './ai.js'
import backtopPage from './backtop.js'
import badgePage from './badge.js'
import bangbooPage from './bangboo.js'
import browserPage from './browser.js'
import buttonPage from './button.js'
import cardPage from './card.js'
import checkboxPage from './checkbox.js'
import collapsePage from './collapse.js'
import confirmPage from './confirm.js'
import drawerPage from './drawer.js'
import dropdownPage from './dropdown.js'
import fairyPage from './fairy.js'
import formPage from './form.js'
import gettingStartedPage from './getting-started.js'
import iconPage from './icon.js'
import inputPage from './input.js'
import linkPage from './link.js'
import marqueePage from './marquee.js'
import menuPage from './menu.js'
import messagePage from './message.js'
import modalPage from './modal.js'
import nowLoadingPage from './now-loading.js'
import nuxtPage from './nuxt.js'
import paginationPage from './pagination.js'
import patternPage from './pattern.js'
import progressPage from './progress.js'
import radioPage from './radio.js'
import scrollbarPage from './scrollbar.js'
import selectPage from './select.js'
import sliderPage from './slider.js'
import switchPage from './switch.js'
import tablePage from './table.js'
import tabsPage from './tabs.js'
import textareaPage from './textarea.js'
import themingPage from './theming.js'
import tooltipPage from './tooltip.js'
import usagePage from './usage.js'
import wipePage from './wipe.js'

export const pages = {
  ai: aiPage,
  backtop: backtopPage,
  badge: badgePage,
  bangboo: bangbooPage,
  browser: browserPage,
  button: buttonPage,
  card: cardPage,
  checkbox: checkboxPage,
  collapse: collapsePage,
  confirm: confirmPage,
  drawer: drawerPage,
  dropdown: dropdownPage,
  fairy: fairyPage,
  form: formPage,
  'getting-started': gettingStartedPage,
  icon: iconPage,
  input: inputPage,
  link: linkPage,
  marquee: marqueePage,
  menu: menuPage,
  message: messagePage,
  modal: modalPage,
  'now-loading': nowLoadingPage,
  nuxt: nuxtPage,
  pagination: paginationPage,
  pattern: patternPage,
  progress: progressPage,
  radio: radioPage,
  scrollbar: scrollbarPage,
  select: selectPage,
  slider: sliderPage,
  switch: switchPage,
  table: tablePage,
  tabs: tabsPage,
  textarea: textareaPage,
  theming: themingPage,
  tooltip: tooltipPage,
  usage: usagePage,
  wipe: wipePage
}

export const nav = [
  { group: 'guide', section: 'guide', pages: ['getting-started', 'usage', 'theming', 'nuxt', 'browser', 'ai'] },
  { group: 'general', section: 'component', pages: ['icon', 'button', 'link'] },
  { group: 'navigation', section: 'component', pages: ['menu', 'tabs', 'dropdown', 'pagination'] },
  { group: 'data-entry', section: 'component', pages: ['radio', 'checkbox', 'input', 'textarea', 'select', 'switch', 'slider', 'form'] },
  { group: 'data-display', section: 'component', pages: ['table', 'progress', 'badge', 'card', 'collapse'] },
  { group: 'feedback', section: 'component', pages: ['tooltip', 'message', 'modal', 'confirm', 'drawer', 'wipe', 'now-loading', 'bangboo', 'fairy'] },
  { group: 'other', section: 'component', pages: ['scrollbar', 'backtop', 'pattern', 'marquee'] }
]

export const pathOf = (page) => {
  if (page === 'getting-started') return '/getting-started'
  const item = nav.find((g) => g.pages.includes(page))
  return `/${item.section}/${page}`
}

export const routeNameOf = (page) => pathOf(page).slice(1).replace('/', '-')
