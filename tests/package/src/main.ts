import { createApp } from 'vue'
import Zui from '@kawayilab/zui'
import '@kawayilab/zui/style.css'
import App from './App.vue'

createApp(App).use(Zui, { isBold: true }).mount('#app')
