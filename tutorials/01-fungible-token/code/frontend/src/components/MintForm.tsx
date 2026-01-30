import { useState, useEffect } from 'react';
import { useNearWallet } from 'near-connect-hooks';

interface MintFormProps {
  contractId: string;
  onSuccess: () => void;
}

export default function MintForm({ contractId, onSuccess }: MintFormProps) {
  const { signedAccountId, callFunction, viewFunction } = useNearWallet();
  const [isOwner, setIsOwner] = useState(false);
  const [accountId, setAccountId] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const checkOwner = async () => {
      if (!signedAccountId) return;

      try {
        const owner = await viewFunction({
          contractId,
          method: 'get_owner',
          args: {}
        });

        setIsOwner(owner === signedAccountId);
      } catch (err) {
        console.error('Error checking owner:', err);
      }
    };

    checkOwner();
  }, [signedAccountId, contractId, viewFunction]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signedAccountId) {
      setError('Please connect your wallet');
      return;
    }

    if (!accountId || !amount) {
      setError('Please fill in all required fields');
      return;
    }

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Convert to base units (assuming 18 decimals)
      const amountInBaseUnits = (parseFloat(amount) * Math.pow(10, 18)).toString();

      await callFunction({
        contractId,
        method: 'mint',
        args: {
          account_id: accountId,
          amount: amountInBaseUnits
        },
        gas: '30000000000000',
        deposit: '0'
      });

      setSuccess(`Successfully minted ${amount} tokens to ${accountId}`);
      setAccountId('');
      setAmount('');
      onSuccess();
    } catch (err: any) {
      console.error('Mint error:', err);
      setError(err.message || 'Minting failed');
    } finally {
      setLoading(false);
    }
  };

  if (!signedAccountId) {
    return null; // Don't show if not connected
  }

  if (!isOwner) {
    return null; // Don't show if not owner
  }

  return (
    <div className="card">
      <h2>Mint Tokens (Owner Only)</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="mint-account">Account ID *</label>
          <input
            id="mint-account"
            type="text"
            value={accountId}
            onChange={(e) => setAccountId(e.target.value)}
            placeholder="recipient.testnet"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="mint-amount">Amount *</label>
          <input
            id="mint-amount"
            type="number"
            step="0.000000000000000001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.0"
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Minting...' : 'Mint Tokens'}
        </button>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
      </form>
    </div>
  );
}
