import { getRoomById, getDevicesByRoomId } from '~/server/data/store'

export default defineEventHandler((event) => {
  const id = Number(event.context.params?.id)
  if (Number.isNaN(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid room ID' })
  }
  const room = getRoomById(id)
  if (!room) {
    throw createError({ statusCode: 404, statusMessage: 'Room not found' })
  }
  return getDevicesByRoomId(id)
})
