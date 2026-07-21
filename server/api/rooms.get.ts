import { getRooms } from '~/server/data/store'

export default defineEventHandler(() => {
  return getRooms()
})
