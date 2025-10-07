import { resetPasswordSchema, type ResetPasswordSchema } from '@/entities';
import { Button, Input } from '@/shared';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

interface ResetPasswordFormProps {
  onSubmit: (data: ResetPasswordSchema) => void;
  email: string;
}

export function ResetPasswordForm({ onSubmit, email }: ResetPasswordFormProps) {
  const { register, handleSubmit } = useForm<ResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      email,
    },
  });

  return (
    <form
      className="flex flex-col gap-3 w-[324px]"
      onSubmit={handleSubmit(onSubmit)}
    >
      <h1 className="text-2xl font-bold">Reset Password</h1>
      <p className="text-sm text-gray-500">Enter your new password</p>
      <Input
        className="w-full"
        placeholder="New Password"
        type="password"
        {...register('password')}
      />
      <Button type="submit">RESET PASSWORD</Button>
    </form>
  );
}
