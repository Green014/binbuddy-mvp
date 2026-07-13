import type { BinBuddyService, Booking, NewBooking } from '../types'

const STORAGE_KEY = 'binbuddy-demo-bookings-v1'

const datePlus = (days: number) => {
  const value = new Date()
  value.setDate(value.getDate() + days)
  return value.toISOString().slice(0, 10)
}

const demoBookings = (): Booking[] => [
  {
    id: 'BB-1048', residentName: 'Aisyah Rahman', phone: '012-345 6789', block: '9', floor: '12', unit: '12-03',
    serviceType: 'bulky', preferredDate: datePlus(1), timeSlot: '09:00–12:00', quantity: '1 sofa',
    notes: 'Please call when the crew arrives.', needsAssistance: true, status: 'confirmed', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: 'BB-1047', residentName: 'Kumar Raj', phone: '017-221 9033', block: '10', floor: '8', unit: '08-11',
    serviceType: 'recycle', preferredDate: datePlus(0), timeSlot: '14:00–17:00', quantity: '3 bags',
    notes: 'Cardboard and plastic bottles.', needsAssistance: false, status: 'assigned', crew: 'Crew A', createdAt: new Date(Date.now() - 86400000).toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: 'BB-1046', residentName: 'Siti Zaleha', phone: '013-800 2027', block: '9', floor: '15', unit: '15-07',
    serviceType: 'cleaning', preferredDate: datePlus(0), timeSlot: '09:00–12:00', quantity: 'Common corridor',
    notes: 'Spill near the lift lobby.', needsAssistance: false, status: 'in_progress', crew: 'Crew B', createdAt: new Date(Date.now() - 172800000).toISOString(), updatedAt: new Date().toISOString(),
  },
  {
    id: 'BB-1045', residentName: 'Nurul Hana', phone: '018-334 8201', block: '10', floor: '3', unit: '03-05',
    serviceType: 'household', preferredDate: datePlus(-2), timeSlot: '14:00–17:00', quantity: '2 bags',
    notes: '', needsAssistance: false, status: 'completed', crew: 'Crew A', completionNote: 'Collected at 3:20 PM.', createdAt: new Date(Date.now() - 345600000).toISOString(), updatedAt: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    id: 'BB-1044', residentName: 'Lee Mei Ling', phone: '016-771 5502', block: '9', floor: '6', unit: '06-02',
    serviceType: 'bulky', preferredDate: datePlus(2), timeSlot: '09:00–12:00', quantity: '1 mattress',
    notes: '', needsAssistance: true, status: 'pending', createdAt: new Date(Date.now() - 7200000).toISOString(), updatedAt: new Date(Date.now() - 7200000).toISOString(),
  },
]

const pause = () => new Promise((resolve) => setTimeout(resolve, 180))

function read(): Booking[] {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    const seed = demoBookings()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed))
    return seed
  }
  return JSON.parse(stored) as Booking[]
}

function write(items: Booking[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export const demoService: BinBuddyService = {
  async listBookings() {
    await pause()
    return read()
  },
  async createBooking(input: NewBooking) {
    await pause()
    const items = read()
    const nextNumber = Math.max(...items.map((item) => Number(item.id.replace('BB-', ''))), 1048) + 1
    const now = new Date().toISOString()
    const booking: Booking = { ...input, id: `BB-${nextNumber}`, status: 'pending', createdAt: now, updatedAt: now }
    write([booking, ...items])
    return booking
  },
  async updateBooking(id, patch) {
    await pause()
    const items = read()
    const current = items.find((item) => item.id === id)
    if (!current) throw new Error('Booking not found')
    const updated = { ...current, ...patch, id: current.id, updatedAt: new Date().toISOString() }
    write(items.map((item) => item.id === id ? updated : item))
    return updated
  },
  async resetDemo() {
    await pause()
    const seed = demoBookings()
    write(seed)
    return seed
  },
}
