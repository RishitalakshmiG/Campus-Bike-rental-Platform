import React from 'react';

interface BikeCardProps {
  bikeId: string;
  model: string;
  status: string;
}

export default function BikeCard({ bikeId, model, status }: BikeCardProps) {
  return (
    <div className="bike-card">
      <h3>{model}</h3>
      <p>ID: {bikeId}</p>
      <p>Status: {status}</p>
    </div>
  );
}
