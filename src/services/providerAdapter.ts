import type { Booking } from '../types'

/**
 * Boundary for the future waste/cleaning provider API. The MVP deliberately
 * keeps dispatch local, so replacing this adapter will not change the UI.
 */
export interface ProviderAdapter {
  dispatch(booking: Booking): Promise<{ externalReference: string }>
  cancel(externalReference: string): Promise<void>
  getStatus(externalReference: string): Promise<string>
}

export const demoProviderAdapter: ProviderAdapter = {
  async dispatch(booking) {
    return { externalReference: `DEMO-${booking.id}` }
  },
  async cancel() {},
  async getStatus() { return 'demo-mode' },
}
