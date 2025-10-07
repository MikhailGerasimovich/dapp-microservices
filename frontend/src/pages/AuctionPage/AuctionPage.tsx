import { useAuctionQuery, useDeleteBid, useUser } from '@/entities';
import { CreateBidForm } from '@/widgets';
import { useParams } from 'react-router';
import { InactiveAuction } from '@/features';
import { Button } from '@/shared';

export function AuctionPage() {
  const { id } = useParams();
  const { data } = useAuctionQuery(Number(id));
  const { data: user } = useUser();
  const { mutate: deleteBid } = useDeleteBid({ auctionId: Number(id) });
  if (!data) return null;
  const {
    author: { firstName, lastName, walletAddress },
    endDate,
    currentBid,
    step,
    name,
    startPrice,
    imageUrl,
    description,
    isActive,
    winner,
    isRedeemed,
  } = data;
  const author = `${firstName} ${lastName || ''}`;
  const currentBidAmount = currentBid?.amount ?? startPrice;

  const showDeleteBid = currentBid && currentBid.userId === user?.id;

  return (
    <div className="w-5xl mx-auto h-full flex flex-col justify-center">
      <h2 className="text-xl font-medium text-center mb-16">Auction</h2>
      <div className="flex gap-4 w-full justify-between">
        <div className="flex flex-col gap-4">
          <div className="text-xl font-medium">{name}</div>
          <img
            src={imageUrl}
            alt={name}
            className="w-[500px] h-[500px] object-cover"
          />
        </div>
        {isActive ? (
          <div className="flex flex-col gap-4">
            <CreateBidForm
              description={description}
              step={step}
              auctionId={Number(id)}
              author={author}
              endDate={endDate}
              startPrice={startPrice}
              currentBidAmount={currentBidAmount}
            />
            {showDeleteBid && (
              <Button
                onClick={() => deleteBid(currentBid?.id)}
                variant="secondary"
              >
                Delete Bid
              </Button>
            )}
          </div>
        ) : (
          <InactiveAuction
            isRedeemed={isRedeemed}
            winner={winner}
            auctionId={Number(id)}
            currentBidAmount={currentBidAmount}
            authorWalletAddress={walletAddress || undefined}
          />
        )}
      </div>
    </div>
  );
}
