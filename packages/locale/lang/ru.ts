import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'ru',
  data: {
    modal: {
      cancel: 'Отмена',
      confirm: 'OK'
    },
    pagination: {
      label: 'Навигация по страницам',
      prev: 'Назад',
      next: 'Далее'
    },
    select: {
      empty: 'Нет данных... \\[ o_x ]/',
      noMatch: 'Совпадений нет... \\[ o_x ]/'
    },
    table: {
      empty: 'Нет данных... \\[ o_x ]/'
    },
    a11y: {
      clear: 'Очистить',
      showPassword: 'Показать пароль',
      hidePassword: 'Скрыть пароль',
      close: 'Закрыть',
      backtop: 'Наверх',
      loading: 'Загрузка'
    }
  }
}

export default locale
