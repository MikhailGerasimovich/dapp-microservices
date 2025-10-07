import { useWallet } from '@/entities';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export function ConnectWallet() {
  useWallet();

  return <ConnectButton />;
}
