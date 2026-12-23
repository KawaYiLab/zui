import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'es',
  data: {
    modal: {
      cancel: 'Cancelar',
      confirm: 'Confirmar'
    },
    pagination: {
      label: 'Paginación',
      prev: 'Anterior',
      next: 'Siguiente'
    },
    select: {
      empty: 'Sin datos... \\[ o_x ]/',
      noMatch: 'No hay coincidencias... \\[ o_x ]/'
    },
    table: {
      empty: 'Sin datos... \\[ o_x ]/'
    },
    a11y: {
      clear: 'Borrar',
      showPassword: 'Mostrar contraseña',
      hidePassword: 'Ocultar contraseña',
      close: 'Cerrar',
      backtop: 'Volver arriba',
      loading: 'Cargando'
    }
  }
}

export default locale
