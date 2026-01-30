import { useState } from 'react';
import { useNearWallet } from 'near-connect-hooks';

interface TransferFormProps {
  contractId: string;
  onSuccess: () => void;
}

export default function TransferForm({ contractId, onSuccess }: TransferFormProps) {
  const { signedAccountId, callFunction } = useNearWallet();
  const [receiver, setReceiver] = useState('');
  const [amount, setAmount] = useState('');
  const [memo, setMemo] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signedAccountId) {
      setError('Please connect your wallet');
      return;
    }

    if (!receiver || !amount) {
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
        method: 'ft_transfer',
        args: {
          receiver_id: receiver,
          amount: amountInBaseUnits,
          memo: memo || null
        },
        gas: '30000000000000',
        deposit: '1' // 1 yoctoNEAR required for ft_transfer
      });

      setSuccess(`Successfully transferred ${amount} tokens to ${receiver}`);
      setReceiver('');
      setAmount('');
      setMemo('');
      onSuccess();
    } catch (err: any) {
      console.error('Transfer error:', err);
      setError(err.message || 'Transfer failed');
    } finally {
      setLoading(false);
    }
  };

  if (!signedAccountId) {
    return (
      <div className="card">
        <h2>Transfer Tokens</h2>
        <p>Connect your wallet to transfer tokens</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Transfer Tokens</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="receiver">Receiver Account *</label>
          <input
            id="receiver"
            type="text"
            value={receiver}
            onChange={(e) => setReceiver(e.target.value)}
            placeholder="recipient.testnet"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount *</label>
          <input
            id="amount"
            type="number"
            step="0.000000000000000001"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.0"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="memo">Memo (optional)</label>
          <input
            id="memo"
            type="text"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="Payment note"
            disabled={loading}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Transferring...' : 'Transfer'}
        </button>

        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
      </form>
    </div>
  );
}
