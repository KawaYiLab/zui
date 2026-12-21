import { useWipe } from '@kawayilab/zui'

const wipe = useWipe()
await wipe({
  text: 'SPECIAL EVENT',
  onCovered: () => router.push('/role')
})
