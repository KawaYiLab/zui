import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'en',
  data: {
    modal: {
      cancel: 'Cancel',
      confirm: 'OK'
    },
    pagination: {
      label: 'Pagination',
      prev: 'Prev Page',
      next: 'Next Page'
    },
    select: {
      empty: 'No Data... \\[ o_x ]/',
      noMatch: 'No matching data... \\[ o_x ]/'
    },
    table: {
      empty: 'No Data... \\[ o_x ]/'
    },
    a11y: {
      clear: 'Clear',
      showPassword: 'Show password',
      hidePassword: 'Hide password',
      close: 'Close',
      backtop: 'Back to top',
      loading: 'Loading'
    }
  }
}

export default locale
