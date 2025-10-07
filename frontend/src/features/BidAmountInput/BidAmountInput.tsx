import { Button, MinusIcon, PlusIcon } from '@/shared';

interface BidAmountInputProps {
  step: number;
  value: number;
  currentBidAmount: number;
  onChange: (value: number | null) => void;
}
export function BidAmountInput({
  step,
  value,
  currentBidAmount,
  onChange,
}: BidAmountInputProps) {
  const handleDecrease = (e: React.MouseEvent) => {
    e.preventDefault();
    onChange(value - step);
  };
  const handleIncrease = (e: React.MouseEvent) => {
    e.preventDefault();
    onChange(value + step);
  };

  return (
    <div className="flex flex-col items-center gap-2 w-full">
      <span className="text-base text-center text-black">
        Please enter your bid amount
      </span>
      <div className="flex border-2 border-black items-center box-border h-10 w-full">
        <Button
          disabled={value <= currentBidAmount + step}
          className="min-w-10 h-10"
          variant="transparent"
          type="button"
          onClick={handleDecrease}
        >
          <MinusIcon />
        </Button>
        <div className="w-full h-full text-primary-500 border-x-2 border-black flex items-center justify-center">
          {value} ETH
        </div>
        <Button
          className="min-w-10 h-10"
          variant="transparent"
          type="button"
          onClick={handleIncrease}
        >
          <PlusIcon />
        </Button>
      </div>
    </div>
  );
}
