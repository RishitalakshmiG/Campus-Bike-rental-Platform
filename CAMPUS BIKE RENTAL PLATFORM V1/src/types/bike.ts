export interface Bike {
  id: string;
  model: string;
  status: 'available' | 'in-use' | 'maintenance';
  location: {
    latitude: number;
    longitude: number;
  };
  batteryLevel?: number;
  lastMaintenance?: Date;
}
