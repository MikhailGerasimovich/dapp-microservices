import {
  requestResetPasswordSchema,
  type RequestResetPasswordSchema,
} from '@/entities';
import { Button, Input } from '@/shared';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

interface RequestResetPasswordFormProps {
  onSubmit: (data: RequestResetPasswordSchema) => void;
}

export function RequestResetPasswordForm({
  onSubmit,
}: RequestResetPasswordFormProps) {
  const { register, handleSubmit } = useForm<RequestResetPasswordSchema>({
    resolver: zodResolver(requestResetPasswordSchema),
  });

  return (
    <form
      className="flex flex-col gap-3 w-[324px]"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h1 className="text-2xl font-bold">Forgot Password</h1>
      <p className="text-sm text-gray-500">
        Enter your email to reset your password
      </p>
      <Input
        className="w-full"
        placeholder="Email"
        type="email"
        {...register('email')}
      />
      <Button type="submit">SEND</Button>
    </form>
  );
}
