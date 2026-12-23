import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'de',
  data: {
    modal: {
      cancel: 'Abbrechen',
      confirm: 'OK'
    },
    pagination: {
      label: 'Seitennavigation',
      prev: 'Vorherige',
      next: 'Nächste'
    },
    select: {
      empty: 'Keine Einträge... \\[ o_x ]/',
      noMatch: 'Keine Übereinstimmung... \\[ o_x ]/'
    },
    table: {
      empty: 'Keine Einträge... \\[ o_x ]/'
    },
    a11y: {
      clear: 'Leeren',
      showPassword: 'Passwort anzeigen',
      hidePassword: 'Passwort verbergen',
      close: 'Schließen',
      backtop: 'Nach oben',
      loading: 'Wird geladen'
    }
  }
}

export default locale
