import type { App, Component, Plugin } from 'vue'

export type SFCWithInstall<T> = T & Plugin

export const withInstall = <T extends Component>(comp: T): SFCWithInstall<T> => {
  const c = comp as SFCWithInstall<T>
  c.install = (app: App) => {
    const name = (comp as { name?: string }).name
    if (name) app.component(name, comp)
  }
  return c
}
