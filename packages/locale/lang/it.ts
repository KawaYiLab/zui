import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'it',
  data: {
    modal: {
      cancel: 'Annulla',
      confirm: 'OK'
    },
    pagination: {
      label: 'Paginazione',
      prev: 'Precedente',
      next: 'Successiva'
    },
    select: {
      empty: 'Nessun dato... \\[ o_x ]/',
      noMatch: 'Nessuna corrispondenza... \\[ o_x ]/'
    },
    table: {
      empty: 'Nessun dato... \\[ o_x ]/'
    },
    a11y: {
      clear: 'Cancella',
      showPassword: 'Mostra password',
      hidePassword: 'Nascondi password',
      close: 'Chiudi',
      backtop: 'Torna su',
      loading: 'Caricamento'
    }
  }
}

export default locale
