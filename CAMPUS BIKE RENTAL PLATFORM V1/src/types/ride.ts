export interface Ride {
  id: string;
  userId: string;
  bikeId: string;
  startTime: Date;
  endTime?: Date;
  startLocation: {
    latitude: number;
    longitude: number;
  };
  endLocation?: {
    latitude: number;
    longitude: number;
  };
  cost: number;
  status: 'active' | 'completed' | 'cancelled';
}
