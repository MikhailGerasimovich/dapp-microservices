import { ROUTES } from '@/shared';
import { RegistrationForm } from '@/widgets';
import { Link } from 'react-router';

export function RegistrationPage() {
  return (
    <div className="flex flex-col gap-16 justify-center items-center h-screen">
      <h2 className="text-[45px] font-bold">Create An Account</h2>
      <RegistrationForm />
      <Link to={ROUTES.LOGIN}>Already have an account? Login</Link>
    </div>
  );
}
