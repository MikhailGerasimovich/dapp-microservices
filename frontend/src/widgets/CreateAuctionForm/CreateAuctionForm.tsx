import { useController, useForm } from 'react-hook-form';
import {
  createAuctionSchema,
  useCreateAuctionMutation,
  type CreateAuctionSchema,
} from '@/entities';
import { Button, FileInput, Input, ROUTES, Select } from '@/shared';
import { useAuctionCategories } from './hooks';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router';
import { MIN_DATE_STRING } from './constants';

export function CreateAuctionForm() {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { isValid },
  } = useForm<CreateAuctionSchema>({
    resolver: zodResolver(createAuctionSchema),
    mode: 'onChange',
  });

  const navigate = useNavigate();

  const { mutate: createAuction } = useCreateAuctionMutation({
    onSuccess: () => {
      navigate(ROUTES.HOME);
    },
  });

  const onSubmit = (data: CreateAuctionSchema) => {
    createAuction(data);
  };

  const {
    field: { onChange: categoryIdOnChange },
  } = useController({
    control,
    name: 'categoryId',
  });
  
  const fileName = watch('image')?.[0]?.name;

  const categories = useAuctionCategories();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 w-[324px]"
    >
      <Input {...register('name')} label="Name" />
      <Input {...register('description')} label="Description" />
      <Select
        onValueChange={(value) => categoryIdOnChange(Number(value))}
        placeholder="Select category"
        options={categories}
        label="Category"
      />
      <Input
        label="Step"
        type="number"
        {...register('step', {
          setValueAs: (value) => Number(value),
        })}
        min={1}
      />
      <Input
        type="date"
        {...register('endDate', {
          setValueAs: (value) => new Date(value),
        })}
        label="End date"
        min={MIN_DATE_STRING}
        defaultValue={MIN_DATE_STRING}
      />
      <FileInput
        className="mx-auto"
        fileName={fileName}
        multiple={false}
        {...register('image')}
        accept="image/jpeg, image/png"
      />
      <Button type="submit" disabled={!isValid}>
        Submit Auction
      </Button>
    </form>
  );
}
