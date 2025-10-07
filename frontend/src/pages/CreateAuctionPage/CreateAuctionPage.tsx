import { CreateAuctionForm } from '@/widgets';
import image from './assets/bro.png';

export function CreateAuctionPage() {
  return (
    <div className="flex justify-center items-center h-full gap-32">
      <CreateAuctionForm />
      <img src={image} alt="bro" />
    </div>
  );
}
