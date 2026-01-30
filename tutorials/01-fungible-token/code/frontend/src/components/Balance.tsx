import { useState, useEffect } from 'react';
import { useNearWallet } from 'near-connect-hooks';

interface BalanceProps {
  contractId: string;
}

export default function Balance({ contractId }: BalanceProps) {
  const { signedAccountId, viewFunction } = useNearWallet();
  const [balance, setBalance] = useState<string>('0');
  const [symbol, setSymbol] = useState<string>('');
  const [decimals, setDecimals] = useState<number>(18);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!signedAccountId) {
      setLoading(false);
      return;
    }

    const fetchBalance = async () => {
      try {
        const [balanceResult, metadata] = await Promise.all([
          viewFunction({
            contractId,
            method: 'ft_balance_of',
            args: { account_id: signedAccountId }
          }),
          viewFunction({
            contractId,
            method: 'ft_metadata',
            args: {}
          })
        ]);

        setBalance(balanceResult as string);
        setSymbol((metadata as any).symbol);
        setDecimals((metadata as any).decimals);
      } catch (error) {
        console.error('Error fetching balance:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBalance();
    const interval = setInterval(fetchBalance, 5000); // Refresh every 5s

    return () => clearInterval(interval);
  }, [signedAccountId, contractId, viewFunction]);

  if (!signedAccountId) {
    return (
      <div className="card">
        <div className="balance-display">
          <p>Connect your wallet to view balance</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="card loading">Loading balance...</div>;
  }

  const formattedBalance = (parseInt(balance) / Math.pow(10, decimals)).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals
  });

  return (
    <div className="card">
      <div className="balance-display">
        <div className="balance-amount">{formattedBalance}</div>
        <div className="balance-label">{symbol}</div>
      </div>
    </div>
  );
}
