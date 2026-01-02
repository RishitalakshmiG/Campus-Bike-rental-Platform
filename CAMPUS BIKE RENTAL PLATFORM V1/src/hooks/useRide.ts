import { useState } from 'react';
import { rideService } from '../services/ride.service';

export const useRide = () => {
  const [currentRide, setCurrentRide] = useState(null);
  const [rideHistory, setRideHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const startRide = async (bikeId: string) => {
    setLoading(true);
    try {
      const ride = await rideService.startRide(bikeId);
      setCurrentRide(ride);
      return ride;
    } finally {
      setLoading(false);
    }
  };

  const endRide = async (rideId: string) => {
    setLoading(true);
    try {
      await rideService.endRide(rideId);
      setCurrentRide(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchRideHistory = async () => {
    const history = await rideService.getRideHistory();
    setRideHistory(history);
  };

  return { currentRide, rideHistory, loading, startRide, endRide, fetchRideHistory };
};
