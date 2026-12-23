import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'ko',
  data: {
    modal: {
      cancel: '취소',
      confirm: '확인'
    },
    pagination: {
      label: '페이지 탐색',
      prev: '이전',
      next: '다음'
    },
    select: {
      empty: '데이터 없음... \\[ o_x ]/',
      noMatch: '일치하는 데이터 없음... \\[ o_x ]/'
    },
    table: {
      empty: '데이터 없음... \\[ o_x ]/'
    },
    a11y: {
      clear: '지우기',
      showPassword: '비밀번호 표시',
      hidePassword: '비밀번호 숨기기',
      close: '닫기',
      backtop: '맨 위로',
      loading: '로딩 중'
    }
  }
}

export default locale
