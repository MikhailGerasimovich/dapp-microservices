import { AllAuctions, PopularAuctions } from '@/widgets';

export function MainPage() {
  return (
    <div className="flex flex-col gap-4">
      <PopularAuctions />
      <AllAuctions />
    </div>
  );
}
