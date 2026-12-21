import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const ok = await confirm('当前操作请求过于频繁，请稍后再试')
