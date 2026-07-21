import type { Room, Device } from './types'
import { rooms as seedRooms } from './rooms'
import { devices as seedDevices } from './devices'

let _rooms: Room[] = []
let _devices: Device[] = []

function seed(): void {
  if (_rooms.length === 0) {
    _rooms = seedRooms.map((r) => ({ ...r }))
  }
  if (_devices.length === 0) {
    _devices = seedDevices.map((d) => ({ ...d }))
  }
}

export function getRooms(): Room[] {
  seed()
  return _rooms
}

export function getRoomById(id: number): Room | undefined {
  seed()
  return _rooms.find((r) => r.id === id)
}

export function getDevices(): Device[] {
  seed()
  return _devices
}

export function getDeviceById(id: number): Device | undefined {
  seed()
  return _devices.find((d) => d.id === id)
}

export function getDevicesByRoomId(roomId: number): Device[] {
  seed()
  return _devices.filter((d) => d.roomId === roomId)
}

export function toggleDevice(id: number): Device | undefined {
  seed()
  const device = _devices.find((d) => d.id === id)
  if (device) {
    device.isOn = !device.isOn
    device.lastToggled = new Date().toISOString()
  }
  return device
}
