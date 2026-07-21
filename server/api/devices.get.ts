import { getDevices } from '~/server/data/store'

export default defineEventHandler(() => {
  return getDevices()
})
