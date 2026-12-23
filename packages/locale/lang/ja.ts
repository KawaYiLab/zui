import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'ja',
  data: {
    modal: {
      cancel: 'キャンセル',
      confirm: '確認'
    },
    pagination: {
      label: 'ページネーション',
      prev: '前へ',
      next: '次へ'
    },
    select: {
      empty: 'データなし... \\[ o_x ]/',
      noMatch: '一致するデータなし... \\[ o_x ]/'
    },
    table: {
      empty: 'データなし... \\[ o_x ]/'
    },
    a11y: {
      clear: 'クリア',
      showPassword: 'パスワードを表示',
      hidePassword: 'パスワードを隠す',
      close: '閉じる',
      backtop: 'トップへ戻る',
      loading: '読み込み中'
    }
  }
}

export default locale
