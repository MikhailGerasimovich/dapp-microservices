import { usePopularAuctionsQuery } from '@/entities';
import { AuctionCard } from '@/features';

export function PopularAuctions() {
  const { data } = usePopularAuctionsQuery();
  if (!data) return null;
  const auctions = data.map(
    ({ id, name, author, currentBid, imageUrl, isActive, winner }) => (
      <AuctionCard
        key={id}
        author={author}
        name={name}
        id={id}
        currentBid={currentBid}
        imageUrl={imageUrl}
        isActive={isActive}
        winner={winner}
      />
    ),
  );
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold">Popular Auctions</h2>
      <div className="flex gap-4 w-full">{auctions}</div>
    </div>
  );
}
