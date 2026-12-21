import { useConfirm } from '@kawayilab/zui'

const confirm = useConfirm()
const ok = await confirm('Too many requests. Please try again later.')
