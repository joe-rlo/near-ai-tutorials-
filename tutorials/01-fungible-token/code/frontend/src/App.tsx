import { useState } from 'react';
import { NearProvider } from 'near-connect-hooks';
import WalletButton from './components/WalletButton';
import TokenInfo from './components/TokenInfo';
import Balance from './components/Balance';
import TransferForm from './components/TransferForm';
import MintForm from './components/MintForm';
import './App.css';

const CONTRACT_ID = import.meta.env.VITE_CONTRACT_ID || 'your-token.testnet';
const NETWORK = import.meta.env.VITE_NETWORK || 'testnet';

function App() {
  return (
    <NearProvider config={{ network: NETWORK as 'mainnet' | 'testnet' }}>
      <TokenApp contractId={CONTRACT_ID} />
    </NearProvider>
  );
}

function TokenApp({ contractId }: { contractId: string }) {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleSuccess = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="app">
      <header>
        <h1>Fungible Token DApp</h1>
        <WalletButton />
      </header>

      <main>
        <TokenInfo contractId={contractId} />
        <Balance contractId={contractId} key={refreshKey} />
        
        <div className="actions">
          <TransferForm contractId={contractId} onSuccess={handleSuccess} />
          <MintForm contractId={contractId} onSuccess={handleSuccess} />
        </div>
      </main>

      <footer>
        <p>Contract: <code>{contractId}</code></p>
        <p>Network: <code>{NETWORK}</code></p>
      </footer>
    </div>
  );
}

export default App;
