export const RIDE_RATE_PER_MINUTE = 0.5;
export const MINIMUM_RIDE_DURATION = 5; // minutes
export const BIKE_CHARGE_TIME = 180; // minutes
export const STATION_SEARCH_RADIUS = 1000; // meters

export const BIKE_STATUS = {
  AVAILABLE: 'available',
  IN_USE: 'in-use',
  MAINTENANCE: 'maintenance',
} as const;

export const RIDE_STATUS = {
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const USER_ROLE = {
  USER: 'user',
  ADMIN: 'admin',
} as const;
