import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'zh-cn',
  data: {
    modal: {
      cancel: '取消',
      confirm: '确认'
    },
    pagination: {
      label: '分页',
      prev: '上一页',
      next: '下一页'
    },
    select: {
      empty: '暂无数据... \\[ o_x ]/',
      noMatch: '无匹配数据... \\[ o_x ]/'
    },
    table: {
      empty: '暂无数据... \\[ o_x ]/'
    },
    a11y: {
      clear: '清空',
      showPassword: '显示密码',
      hidePassword: '隐藏密码',
      close: '关闭',
      backtop: '回到顶部',
      loading: '加载中'
    }
  }
}

export default locale
