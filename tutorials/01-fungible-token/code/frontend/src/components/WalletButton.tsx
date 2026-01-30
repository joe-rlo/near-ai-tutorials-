import { useNearWallet } from 'near-connect-hooks';

export default function WalletButton() {
  const { signedAccountId, signIn, signOut, loading } = useNearWallet();

  if (loading) {
    return <button className="wallet-button" disabled>Loading...</button>;
  }

  if (signedAccountId) {
    return (
      <button className="wallet-button connected" onClick={signOut}>
        Disconnect {signedAccountId}
      </button>
    );
  }

  return (
    <button className="wallet-button" onClick={signIn}>
      Connect Wallet
    </button>
  );
}
