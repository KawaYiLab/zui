import { ref } from 'vue'
import type { ButtonProps, InputInstance } from '@kawayilab/zui'

const size: ButtonProps['size'] = 'small'

const inputRef = ref<InputInstance>()
inputRef.value?.focus()
