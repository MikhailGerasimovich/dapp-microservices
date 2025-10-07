import {
  useAccount,
} from 'wagmi';
import { parseEther } from 'viem';
import { Button } from '@/shared';
import { useRedeemAuctionMutation } from '@/entities';

interface PaymentFormProps {
  auctionId: number;
  amount: number;
  authorWalletAddress: string;
  onSuccess?: () => void;
}

export function PaymentForm({
  auctionId,
  amount,
  authorWalletAddress,
}: PaymentFormProps) {
  const { address } = useAccount();
  const { sendTransaction } = useRedeemAuctionMutation(auctionId);

  const handlePayment = async () => {
    sendTransaction({
      to: authorWalletAddress as `0x${string}`,
      value: parseEther(amount.toString()),
    });
  };

  return (
    <div className="flex flex-col gap-4 p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-semibold">Complete Payment</h3>
      <div className="space-y-2">
        <p className="text-sm text-gray-600">
          Amount to pay:{' '}
          <span className="font-semibold">{amount.toFixed(2)} ETH</span>
        </p>
        <p className="text-sm text-gray-600">
          To: <span className="font-mono text-xs">{authorWalletAddress}</span>
        </p>
      </div>
      <Button
        onClick={handlePayment}
        disabled={!address}
        className="w-full"
      >
        Send Payment
      </Button>
    </div>
  );
}
