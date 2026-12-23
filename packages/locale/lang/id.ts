import type { ZenlessLocale } from '@src/types'

const locale: ZenlessLocale = {
  name: 'id',
  data: {
    modal: {
      cancel: 'Batal',
      confirm: 'OK'
    },
    pagination: {
      label: 'Navigasi halaman',
      prev: 'Sebelumnya',
      next: 'Berikutnya'
    },
    select: {
      empty: 'Tidak ada data... \\[ o_x ]/',
      noMatch: 'Tidak ada data yang cocok... \\[ o_x ]/'
    },
    table: {
      empty: 'Tidak ada data... \\[ o_x ]/'
    },
    a11y: {
      clear: 'Hapus',
      showPassword: 'Tampilkan kata sandi',
      hidePassword: 'Sembunyikan kata sandi',
      close: 'Tutup',
      backtop: 'Kembali ke atas',
      loading: 'Memuat'
    }
  }
}

export default locale
