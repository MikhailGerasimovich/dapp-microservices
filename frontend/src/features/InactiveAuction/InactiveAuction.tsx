import { type UserSchema, useUser } from '@/entities';
import { PaymentForm } from '@/widgets';

interface InactiveAuctionProps {
  winner: UserSchema | null;
  isRedeemed: boolean;
  auctionId: number;
  currentBidAmount: number;
  authorWalletAddress?: string;
}

export function InactiveAuction({
  winner,
  isRedeemed,
  auctionId,
  currentBidAmount,
  authorWalletAddress,
}: InactiveAuctionProps) {
  const { data: currentUser } = useUser();

  const isWinner = currentUser?.id === winner?.id;
  const showPaymentForm = !isRedeemed && isWinner;

  return (
    <div className="flex flex-col gap-4 justify-center items-center">
      <div className="flex items-center flex-col justify-center">
        <div className="text-xl font-medium">Auction is inactive</div>
        <div className="text-sm text-gray-500">The auction has ended.</div>
        {winner && (
          <div className="text-sm text-gray-500">
            The winner is {winner.firstName} {winner.lastName}
          </div>
        )}
      </div>

      {showPaymentForm && (
        <PaymentForm
          auctionId={auctionId}
          amount={currentBidAmount}
          authorWalletAddress={authorWalletAddress || ''}
        />
      )}

      {isRedeemed && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-700">Redeemed</p>
        </div>
      )}
    </div>
  );
}
