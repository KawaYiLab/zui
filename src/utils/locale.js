import { zhCn } from 'zenless-ui/locale/index'

const pick = (data, path) => path.split('.').reduce((acc, key) => (acc == null ? acc : acc[key]), data)

export const translate = (zenless, path) => pick(zenless?.locale?.data, path) ?? pick(zhCn.data, path) ?? ''
