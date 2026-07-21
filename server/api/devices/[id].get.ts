import { getDeviceById } from '~/server/data/store'

export default defineEventHandler((event) => {
  const id = Number(event.context.params?.id)
  if (Number.isNaN(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid device ID' })
  }
  const device = getDeviceById(id)
  if (!device) {
    throw createError({ statusCode: 404, statusMessage: 'Device not found' })
  }
  return device
})
