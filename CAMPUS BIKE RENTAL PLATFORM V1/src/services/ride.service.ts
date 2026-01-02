import { apiCall } from './api';

export const rideService = {
  startRide: async (bikeId: string) => {
    return apiCall('/rides/start', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bikeId }),
    });
  },

  endRide: async (rideId: string) => {
    return apiCall(`/rides/${rideId}/end`, { method: 'POST' });
  },

  getRideHistory: async () => {
    return apiCall('/rides/history');
  },

  getAvailableBikes: async () => {
    return apiCall('/bikes/available');
  },
};

export default rideService;
