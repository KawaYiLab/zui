import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'fr',
  data: {
    modal: {
      cancel: 'Annuler',
      confirm: 'OK'
    },
    pagination: {
      label: 'Pagination',
      prev: 'Précédente',
      next: 'Suivante'
    },
    select: {
      empty: 'Aucune donnée... \\[ o_x ]/',
      noMatch: 'Aucune correspondance... \\[ o_x ]/'
    },
    table: {
      empty: 'Aucune donnée... \\[ o_x ]/'
    },
    a11y: {
      clear: 'Effacer',
      showPassword: 'Afficher le mot de passe',
      hidePassword: 'Masquer le mot de passe',
      close: 'Fermer',
      backtop: 'Retour en haut',
      loading: 'Chargement'
    }
  }
}

export default locale
