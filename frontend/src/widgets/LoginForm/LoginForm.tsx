import { useLoginUserMutation, type LoginSchema } from '@/entities';
import { Button, Input } from '@/shared';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { ROUTES } from '@/shared';
import { useState } from 'react';

export function LoginForm() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') ?? '';
  const { register, handleSubmit } = useForm<LoginSchema>({
    defaultValues: { email },
  });
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const { mutate: loginUser } = useLoginUserMutation({
    onSuccess: () => {
      navigate(ROUTES.HOME);
    },
    onError: () => {
      setError('Invalid email or password');
    },
  });

  const onSubmit = (data: LoginSchema) => {
    loginUser({ ...data });
  };

  return (
    <form
      className="flex flex-col gap-3 w-[324px]"
      onSubmit={handleSubmit(onSubmit)}
    >
      {error && <p className="text-red-500">{error}</p>}
      <Input
        className="w-full"
        {...register('email')}
        placeholder="Email"
        type="email"
      />
      <Input
        className="w-full"
        {...register('password')}
        placeholder="Password"
        type="password"
      />
      <Link
        to={ROUTES.FORGOT_PASSWORD}
        className="text-sm text-gray-500 text-right"
      >
        Forgot password?
      </Link>
      <Button type="submit">LOGIN</Button>
    </form>
  );
}
