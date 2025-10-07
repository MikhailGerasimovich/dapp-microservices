import {
  createBidSchema,
  useCreateBidMutation,
  type CreateBidSchema,
} from '@/entities';
import { BidAmountInput, Countdown } from '@/features';
import { Button } from '@/shared';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';

interface CreateBidFormProps {
  author: string;
  endDate: Date;
  startPrice: number;
  currentBidAmount: number;
  step: number;
  auctionId: number;
  description?: string;
}

export function CreateBidForm({
  author,
  endDate,
  startPrice,
  currentBidAmount,
  step,
  auctionId,
  description
}: CreateBidFormProps) {
  const {
    control,
    handleSubmit,
    formState: { isValid },
    watch,
  } = useForm<CreateBidSchema>({
    resolver: zodResolver(createBidSchema),
    defaultValues: {
      amount: currentBidAmount + step,
    },
  });

  const amount = watch('amount');

  const isDisabled = !isValid || amount < currentBidAmount + step;

  const { mutate: createBid } = useCreateBidMutation(auctionId);

  const onSubmit = (data: CreateBidSchema) => {
    createBid(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-[350px] flex flex-col justify-center"
    >
      {description && <p className="text-sm mb-16">{description}</p>}
      <div className="px-8 flex flex-col gap-4 mb-6">
        <div className="text-[#727272] text-xs text-center">
          By <span className="text-black text-xs font-medium">{author}</span>
        </div>
        <h2 className="text-xl font-semibold text-center">Timer Remaining</h2>
        <div className="flex gap-2 justify-center">
          <Countdown endDate={new Date(endDate)} />
        </div>
        <div className="flex justify-between">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-center font-semibold text-black">
              Initial Offer
            </span>
            <span className="text-xs text-center font-semibold text-primary-500">
              {startPrice} ETH
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-center font-semibold text-black">
              Latest Offer
            </span>
            <span className="text-xs text-center font-semibold text-primary-500">
              {currentBidAmount} ETH
            </span>
          </div>
        </div>
        <Controller
          control={control}
          name="amount"
          render={({ field: { value, onChange } }) => (
            <BidAmountInput
              step={step}
              currentBidAmount={currentBidAmount}
              value={value}
              onChange={onChange}
            />
          )}
        />
      </div>
      <Button className="h-16" type="submit" disabled={isDisabled}>
        Submit your bid
      </Button>
    </form>
  );
}
