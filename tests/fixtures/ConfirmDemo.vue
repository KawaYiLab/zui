<template>
  <button type="button" class="opener" @click="open">打开确认框</button>
  <output data-testid="result">{{ result }}</output>
  <output data-testid="checked">{{ checked }}</output>
</template>

<script setup>
import { ref } from 'vue'
import { useConfirm } from 'zui'

const props = defineProps({
  options: { type: [Object, String], required: true },
  closeAfter: Number
})
const confirm = useConfirm()
const result = ref('')
const checked = ref('')
const open = async () => {
  const options = typeof props.options === 'string'
    ? props.options
    : { ...props.options, onCheck: (value) => { checked.value = String(value) } }
  if (props.closeAfter) setTimeout(() => confirm.close(), props.closeAfter)
  result.value = String(await confirm(options))
}
</script>
