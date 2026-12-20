import { inject, type App } from 'vue'
import type { ZenlessContext, ZenlessInstallOptions } from '@src/types'
import { createZenlessContext, defaultZenlessContext, setLastInstalledContext } from './context'
import { zenlessContextKey } from './constants'
import { startAnimationSync } from '@src/utils/animate-sync'

import * as locale from './locale/index'
import ZScrollbar from 'zui/scrollbar/index'
import ZButton from 'zui/button/index'
import ZIcon from 'zui/icon/index'
import ZLink from 'zui/link/index'
import ZCollapse from 'zui/collapse/index'
import ZCollapseItem from 'zui/collapse-item/index'
import ZMenu from 'zui/menu/index'
import ZMenuItem from 'zui/menu-item/index'
import ZBacktop from 'zui/backtop/index'
import ZBadge from 'zui/badge/index'
import ZTabs from 'zui/tabs/index'
import ZTabPanel from 'zui/tab-panel/index'
import ZTooltip from 'zui/tooltip/index'
import ZRadio from 'zui/radio/index'
import ZRadioGroup from 'zui/radio-group/index'
import ZRadioButton from 'zui/radio-button/index'
import ZCheckbox from 'zui/checkbox/index'
import ZCheckboxGroup from 'zui/checkbox-group/index'
import ZCheckboxButton from 'zui/checkbox-button/index'
import ZSlider from 'zui/slider/index'
import ZSwitch from 'zui/switch/index'
import ZInput from 'zui/input/index'
import ZTextarea from 'zui/textarea/index'
import ZSelect from 'zui/select/index'
import ZOption from 'zui/option/index'
import ZDropdown from 'zui/dropdown/index'
import ZDropdownItem from 'zui/dropdown-item/index'
import ZPagination from 'zui/pagination/index'
import ZCard from 'zui/card/index'
import ZModal from 'zui/modal/index'
import ZDrawer from 'zui/drawer/index'
import ZMessage, { useMessage } from 'zui/message/index'
import { useConfirm, setConfirmAppContext } from 'zui/confirm/index'
import { useWipe } from 'zui/wipe/index'
import ZProgress from 'zui/progress/index'
import ZTable from 'zui/table/index'
import ZTableColumn from 'zui/table-column/index'
import ZForm from 'zui/form/index'
import ZFormItem from 'zui/form-item/index'
import ZPattern from 'zui/pattern/index'
import ZMarquee from 'zui/marquee/index'
import './index.css'

const components = [
  ZScrollbar,
  ZIcon,
  ZButton,
  ZLink,
  ZCollapse,
  ZCollapseItem,
  ZMenu,
  ZMenuItem,
  ZBacktop,
  ZBadge,
  ZTabs,
  ZTabPanel,
  ZTooltip,
  ZRadio,
  ZRadioGroup,
  ZRadioButton,
  ZCheckbox,
  ZCheckboxGroup,
  ZCheckboxButton,
  ZSlider,
  ZSwitch,
  ZInput,
  ZTextarea,
  ZSelect,
  ZOption,
  ZDropdown,
  ZDropdownItem,
  ZPagination,
  ZCard,
  ZModal,
  ZDrawer,
  ZMessage,
  ZProgress,
  ZTable,
  ZTableColumn,
  ZForm,
  ZFormItem,
  ZPattern,
  ZMarquee
]

const install = (app: App, opts: ZenlessInstallOptions = {}) => {
  const ctx = createZenlessContext(opts)
  app.provide(zenlessContextKey, ctx)
  setLastInstalledContext(ctx)
  setConfirmAppContext(app._context)
  components.forEach((component) => {
    component.install?.(app)
  })
  startAnimationSync()
}

export const useZenless = (): ZenlessContext => inject(zenlessContextKey, defaultZenlessContext)

export { locale }
export { ZMessage }
export type * from '@src/types'
export { ZScrollbar }
export { ZIcon }
export { ZButton }
export { ZLink }
export { ZCollapse }
export { ZCollapseItem }
export { ZMenu }
export { ZMenuItem }
export { ZBacktop }
export { ZBadge }
export { ZTabs }
export { ZTabPanel }
export { ZTooltip }
export { ZRadio }
export { ZRadioGroup }
export { ZRadioButton }
export { ZCheckbox }
export { ZCheckboxGroup }
export { ZCheckboxButton }
export { ZSlider }
export { ZSwitch }
export { ZInput }
export { ZTextarea }
export { ZSelect }
export { ZOption }
export { ZDropdown }
export { ZDropdownItem }
export { ZPagination }
export { ZCard }
export { ZModal }
export { ZDrawer }
export { useMessage }
export { useConfirm }
export { useWipe }
export { ZProgress }
export { ZTable }
export { ZTableColumn }
export { ZForm }
export { ZFormItem }
export { ZPattern }
export { ZMarquee }
export default {
  install
}

declare module 'vue' {
  export interface GlobalComponents {
    ZMessage: typeof ZMessage
    ZScrollbar: typeof ZScrollbar
    ZIcon: typeof ZIcon
    ZButton: typeof ZButton
    ZLink: typeof ZLink
    ZCollapse: typeof ZCollapse
    ZCollapseItem: typeof ZCollapseItem
    ZMenu: typeof ZMenu
    ZMenuItem: typeof ZMenuItem
    ZBacktop: typeof ZBacktop
    ZBadge: typeof ZBadge
    ZTabs: typeof ZTabs
    ZTabPanel: typeof ZTabPanel
    ZTooltip: typeof ZTooltip
    ZRadio: typeof ZRadio
    ZRadioGroup: typeof ZRadioGroup
    ZRadioButton: typeof ZRadioButton
    ZCheckbox: typeof ZCheckbox
    ZCheckboxGroup: typeof ZCheckboxGroup
    ZCheckboxButton: typeof ZCheckboxButton
    ZSlider: typeof ZSlider
    ZSwitch: typeof ZSwitch
    ZInput: typeof ZInput
    ZTextarea: typeof ZTextarea
    ZSelect: typeof ZSelect
    ZOption: typeof ZOption
    ZDropdown: typeof ZDropdown
    ZDropdownItem: typeof ZDropdownItem
    ZPagination: typeof ZPagination
    ZCard: typeof ZCard
    ZModal: typeof ZModal
    ZDrawer: typeof ZDrawer
    ZProgress: typeof ZProgress
    ZTable: typeof ZTable
    ZTableColumn: typeof ZTableColumn
    ZForm: typeof ZForm
    ZFormItem: typeof ZFormItem
    ZPattern: typeof ZPattern
    ZMarquee: typeof ZMarquee
  }
}
