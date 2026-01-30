import { useState, useEffect } from 'react';
import { useNearWallet } from 'near-connect-hooks';

interface TokenMetadata {
  name: string;
  symbol: string;
  decimals: number;
  icon?: string;
}

interface TokenInfoProps {
  contractId: string;
}

export default function TokenInfo({ contractId }: TokenInfoProps) {
  const { viewFunction } = useNearWallet();
  const [metadata, setMetadata] = useState<TokenMetadata | null>(null);
  const [totalSupply, setTotalSupply] = useState<string>('0');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTokenInfo = async () => {
      try {
        const [meta, supply] = await Promise.all([
          viewFunction({
            contractId,
            method: 'ft_metadata',
            args: {}
          }),
          viewFunction({
            contractId,
            method: 'ft_total_supply',
            args: {}
          })
        ]);

        setMetadata(meta as TokenMetadata);
        setTotalSupply(supply as string);
      } catch (error) {
        console.error('Error fetching token info:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTokenInfo();
  }, [contractId, viewFunction]);

  if (loading) {
    return <div className="card loading">Loading token info...</div>;
  }

  if (!metadata) {
    return <div className="card error">Failed to load token info</div>;
  }

  const formattedSupply = (parseInt(totalSupply) / Math.pow(10, metadata.decimals)).toLocaleString();

  return (
    <div className="card">
      <h2>Token Information</h2>
      <div className="token-info">
        <div className="info-item">
          <div className="info-label">Name</div>
          <div className="info-value">{metadata.name}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Symbol</div>
          <div className="info-value">{metadata.symbol}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Decimals</div>
          <div className="info-value">{metadata.decimals}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Total Supply</div>
          <div className="info-value">{formattedSupply}</div>
        </div>
      </div>
    </div>
  );
}
