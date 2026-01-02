import React from 'react';

interface LoaderProps {
  isLoading: boolean;
}

export default function Loader({ isLoading }: LoaderProps) {
  if (!isLoading) return null;
  
  return <div className="loader">Loading...</div>;
}
