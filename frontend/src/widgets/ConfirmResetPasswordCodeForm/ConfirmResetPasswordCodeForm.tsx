import {
  confirmResetPasswordCodeSchema,
  type ConfirmResetPasswordCodeSchema,
} from '@/entities';
import { Button, Input } from '@/shared';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

interface ConfirmResetPasswordCodeFormProps {
  onSubmit: (data: ConfirmResetPasswordCodeSchema) => void;
  email: string;
}

export function ConfirmResetPasswordCodeForm({
  onSubmit,
  email,
}: ConfirmResetPasswordCodeFormProps) {
  const { register, handleSubmit } = useForm<ConfirmResetPasswordCodeSchema>({
    resolver: zodResolver(confirmResetPasswordCodeSchema),
    defaultValues: {
      email,
    },
  });

  return (
    <form
      className="flex flex-col gap-3 w-[324px]"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h1 className="text-2xl font-bold">Confirm Reset Code</h1>
      <p className="text-sm text-gray-500">
        Enter the reset code sent to your email
      </p>
      <Input
        className="w-full"
        placeholder="Reset Code"
        type="text"
        {...register('code')}
      />
      <Button type="submit">CONFIRM</Button>
    </form>
  );
}
