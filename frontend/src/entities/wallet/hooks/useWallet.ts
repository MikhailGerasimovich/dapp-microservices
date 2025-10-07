import { useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useUser } from '../../user';
import {
  useConnectWalletMutation,
  useDisconnectWalletMutation,
} from '../mutations';

export function useWallet() {
  const { mutate: connectWallet } = useConnectWalletMutation();
  const { mutate: disconnectWallet } = useDisconnectWalletMutation();
  const account = useAccount();

  const { isConnected, isDisconnected, address } = account;

  const { data: user, isLoading: isUserLoading } = useUser();

  const isWalletConnected = !!user?.walletAddress;

  useEffect(() => {
    if (isConnected && address && !isWalletConnected && !isUserLoading) {
      connectWallet(address);
    }
  }, [isConnected, address, connectWallet, isWalletConnected, isUserLoading]);

  useEffect(() => {
    if (isDisconnected) {
      disconnectWallet();
    }
  }, [isDisconnected, disconnectWallet]);

  return { ...account, isWalletConnected, disconnectWallet };
}
