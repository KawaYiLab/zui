import { createApp } from 'vue'
import Zui from '@kawayilab/zui'
import '@kawayilab/zui/style.css'
import App from './App.vue'

const app = createApp(App)

app.use(Zui)
app.mount('#app')
