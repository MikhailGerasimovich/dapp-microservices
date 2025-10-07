import { LoginForm } from '@/widgets';
import { Link } from 'react-router';
import { ROUTES } from '@/shared';

export function LoginPage() {
  return (
    <div className="flex flex-col gap-16 justify-center items-center h-screen">
      <h2 className="text-[45px] font-bold">Login</h2>
      <LoginForm />
      <Link to={ROUTES.REGISTRATION}>Don't have an account? Register</Link>
    </div>
  );
}
