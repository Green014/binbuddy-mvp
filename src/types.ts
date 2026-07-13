export type Role = 'resident' | 'manager' | 'crew'
export type Locale = 'en' | 'ms'
export type ServiceType = 'bulky' | 'household' | 'recycle' | 'cleaning'
export type BookingStatus = 'pending' | 'confirmed' | 'assigned' | 'arrived' | 'in_progress' | 'completed' | 'cancelled'

export interface Booking {
  id: string
  residentName: string
  phone: string
  block: '9' | '10'
  floor: string
  unit: string
  serviceType: ServiceType
  preferredDate: string
  timeSlot: string
  quantity: string
  notes: string
  needsAssistance: boolean
  status: BookingStatus
  crew?: string
  createdAt: string
  updatedAt: string
  completionNote?: string
}

export interface NewBooking {
  residentName: string
  phone: string
  block: '9' | '10'
  floor: string
  unit: string
  serviceType: ServiceType
  preferredDate: string
  timeSlot: string
  quantity: string
  notes: string
  needsAssistance: boolean
}

export interface BinBuddyService {
  listBookings(): Promise<Booking[]>
  createBooking(input: NewBooking): Promise<Booking>
  updateBooking(id: string, patch: Partial<Booking>): Promise<Booking>
  resetDemo(): Promise<Booking[]>
}
