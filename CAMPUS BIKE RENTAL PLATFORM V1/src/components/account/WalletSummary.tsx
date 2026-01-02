import React from 'react';

interface WalletSummaryProps {
  balance: number;
}

export default function WalletSummary({ balance }: WalletSummaryProps) {
  return (
    <div className="wallet-summary">
      <h3>Wallet Balance</h3>
      <p>${balance.toFixed(2)}</p>
    </div>
  );
}
