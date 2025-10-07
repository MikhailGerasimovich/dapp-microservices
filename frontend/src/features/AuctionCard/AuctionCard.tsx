import { useUser, type AuctionSchema } from '@/entities';
import { AUCTION_ROUTES, Button } from '@/shared';
import { Link } from 'react-router';

type AuctionCardProps = Pick<
  AuctionSchema,
  'name' | 'author' | 'currentBid' | 'id' | 'imageUrl' | 'isActive' | 'winner'
>;

export function AuctionCard({
  name,
  author: { firstName, lastName },
  currentBid,
  id,
  imageUrl,
  isActive,
  winner,
}: AuctionCardProps) {
  const amount = currentBid?.amount || 0;
  const link = AUCTION_ROUTES.AUCTION.replace(':id', id.toString());
  const { data: user } = useUser();
  const isWinner = winner?.id === user?.id;

  const button = isWinner ? (
    <Link to={link}>
      <Button className="w-full">View Auction</Button>
    </Link>
  ) : isActive ? (
    <Link to={link}>
      <Button className="w-full">Join Auction</Button>
    </Link>
  ) : null;
  return (
    <div className="flex flex-col flex-1 shadow-xl rounded">
      <div className="h-64 w-full">
        <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 flex flex-col gap-3">
        <div className="text-[14px] font-bold">{name}</div>
        <div>
          <span className="text-[11px] text-[#727272]">By </span>
          <span className="text-[11px]">
            {firstName} {lastName}
          </span>
        </div>
        <div className="h-0.5 bg-[#F0F0F0] w-full" />
        <div>
          {isActive ? (
            <>
              <div className="text-[10px] text-[#727272]">New Offer</div>
              <div className="text-[#ED893E] text-[12px]">{amount} ETH</div>
            </>
          ) : (
            <div className="text-[10px] text-[#727272]">
              Winner {winner?.firstName} {winner?.lastName}
            </div>
          )}
        </div>
        {button}
      </div>
    </div>
  );
}
