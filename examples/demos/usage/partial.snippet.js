import { createApp } from 'vue'
import { ZButton, ZInput } from '@kawayilab/zui'
import '@kawayilab/zui/style.css'
import App from './App.vue'

const app = createApp(App)

app.component('ZButton', ZButton)
app.component('ZInput', ZInput)
app.mount('#app')
