export interface Room {
  id: number
  name: string
  icon: string
}

export interface Device {
  id: number
  name: string
  type: DeviceType
  roomId: number
  isOn: boolean
  icon: string
  wattage?: number
  manufacturer?: string
  model?: string
  firmwareVersion?: string
  lastToggled?: string
}

export type DeviceType = 'light' | 'switch' | 'thermostat' | 'sensor' | 'plug' | 'fan'
