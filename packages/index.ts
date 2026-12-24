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
import ZBangboo from 'zui/bangboo/index'
import ZNowLoading from 'zui/now-loading/index'
import ZFairy from 'zui/fairy/index'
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
  ZMarquee,
  ZBangboo,
  ZNowLoading,
  ZFairy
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
export { ZBangboo }
export { ZNowLoading }
export { ZFairy }
export default {
  install
}

type ComponentPropsOf<T> = T extends new (...args: any) => { $props: infer P } ? NonNullable<P> : never
export type ScrollbarProps = ComponentPropsOf<typeof ZScrollbar>
export type ScrollbarInstance = InstanceType<typeof ZScrollbar>
export type IconProps = ComponentPropsOf<typeof ZIcon>
export type IconInstance = InstanceType<typeof ZIcon>
export type ButtonProps = ComponentPropsOf<typeof ZButton>
export type ButtonInstance = InstanceType<typeof ZButton>
export type LinkProps = ComponentPropsOf<typeof ZLink>
export type LinkInstance = InstanceType<typeof ZLink>
export type CollapseProps = ComponentPropsOf<typeof ZCollapse>
export type CollapseInstance = InstanceType<typeof ZCollapse>
export type CollapseItemProps = ComponentPropsOf<typeof ZCollapseItem>
export type CollapseItemInstance = InstanceType<typeof ZCollapseItem>
export type MenuProps = ComponentPropsOf<typeof ZMenu>
export type MenuInstance = InstanceType<typeof ZMenu>
export type MenuItemProps = ComponentPropsOf<typeof ZMenuItem>
export type MenuItemInstance = InstanceType<typeof ZMenuItem>
export type BacktopProps = ComponentPropsOf<typeof ZBacktop>
export type BacktopInstance = InstanceType<typeof ZBacktop>
export type BadgeProps = ComponentPropsOf<typeof ZBadge>
export type BadgeInstance = InstanceType<typeof ZBadge>
export type TabsProps = ComponentPropsOf<typeof ZTabs>
export type TabsInstance = InstanceType<typeof ZTabs>
export type TabPanelProps = ComponentPropsOf<typeof ZTabPanel>
export type TabPanelInstance = InstanceType<typeof ZTabPanel>
export type TooltipProps = ComponentPropsOf<typeof ZTooltip>
export type TooltipInstance = InstanceType<typeof ZTooltip>
export type RadioProps = ComponentPropsOf<typeof ZRadio>
export type RadioInstance = InstanceType<typeof ZRadio>
export type RadioGroupProps = ComponentPropsOf<typeof ZRadioGroup>
export type RadioGroupInstance = InstanceType<typeof ZRadioGroup>
export type RadioButtonProps = ComponentPropsOf<typeof ZRadioButton>
export type RadioButtonInstance = InstanceType<typeof ZRadioButton>
export type CheckboxProps = ComponentPropsOf<typeof ZCheckbox>
export type CheckboxInstance = InstanceType<typeof ZCheckbox>
export type CheckboxGroupProps = ComponentPropsOf<typeof ZCheckboxGroup>
export type CheckboxGroupInstance = InstanceType<typeof ZCheckboxGroup>
export type CheckboxButtonProps = ComponentPropsOf<typeof ZCheckboxButton>
export type CheckboxButtonInstance = InstanceType<typeof ZCheckboxButton>
export type SliderProps = ComponentPropsOf<typeof ZSlider>
export type SliderInstance = InstanceType<typeof ZSlider>
export type SwitchProps = ComponentPropsOf<typeof ZSwitch>
export type SwitchInstance = InstanceType<typeof ZSwitch>
export type InputProps = ComponentPropsOf<typeof ZInput>
export type InputInstance = InstanceType<typeof ZInput>
export type TextareaProps = ComponentPropsOf<typeof ZTextarea>
export type TextareaInstance = InstanceType<typeof ZTextarea>
export type SelectProps = ComponentPropsOf<typeof ZSelect>
export type SelectInstance = InstanceType<typeof ZSelect>
export type OptionProps = ComponentPropsOf<typeof ZOption>
export type OptionInstance = InstanceType<typeof ZOption>
export type DropdownProps = ComponentPropsOf<typeof ZDropdown>
export type DropdownInstance = InstanceType<typeof ZDropdown>
export type DropdownItemProps = ComponentPropsOf<typeof ZDropdownItem>
export type DropdownItemInstance = InstanceType<typeof ZDropdownItem>
export type PaginationProps = ComponentPropsOf<typeof ZPagination>
export type PaginationInstance = InstanceType<typeof ZPagination>
export type CardProps = ComponentPropsOf<typeof ZCard>
export type CardInstance = InstanceType<typeof ZCard>
export type ModalProps = ComponentPropsOf<typeof ZModal>
export type ModalInstance = InstanceType<typeof ZModal>
export type DrawerProps = ComponentPropsOf<typeof ZDrawer>
export type DrawerInstance = InstanceType<typeof ZDrawer>
export type ProgressProps = ComponentPropsOf<typeof ZProgress>
export type ProgressInstance = InstanceType<typeof ZProgress>
export type TableProps = ComponentPropsOf<typeof ZTable>
export type TableInstance = InstanceType<typeof ZTable>
export type TableColumnProps = ComponentPropsOf<typeof ZTableColumn>
export type TableColumnInstance = InstanceType<typeof ZTableColumn>
export type FormProps = ComponentPropsOf<typeof ZForm>
export type FormInstance = InstanceType<typeof ZForm>
export type FormItemProps = ComponentPropsOf<typeof ZFormItem>
export type FormItemInstance = InstanceType<typeof ZFormItem>
export type PatternProps = ComponentPropsOf<typeof ZPattern>
export type PatternInstance = InstanceType<typeof ZPattern>
export type MarqueeProps = ComponentPropsOf<typeof ZMarquee>
export type MarqueeInstance = InstanceType<typeof ZMarquee>
export type BangbooProps = ComponentPropsOf<typeof ZBangboo>
export type BangbooInstance = InstanceType<typeof ZBangboo>
export type NowLoadingProps = ComponentPropsOf<typeof ZNowLoading>
export type NowLoadingInstance = InstanceType<typeof ZNowLoading>
export type FairyProps = ComponentPropsOf<typeof ZFairy>
export type FairyInstance = InstanceType<typeof ZFairy>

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
    ZBangboo: typeof ZBangboo
    ZNowLoading: typeof ZNowLoading
    ZFairy: typeof ZFairy
  }
}
