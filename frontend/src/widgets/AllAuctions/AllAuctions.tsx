import { useGetAuctionsQuery } from '@/entities';
import { AuctionCard } from '@/features';

export function AllAuctions() {
  const { data } = useGetAuctionsQuery();

  const auctions = data?.map((auction) => (
    <AuctionCard key={auction.id} {...auction} />
  ));

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-bold">All Auctions</h2>
      <div className="grid grid-cols-4 gap-4">{auctions}</div>
    </div>
  );
}
