import {
  ConfirmResetPasswordCodeForm,
  RequestResetPasswordForm,
  ResetPasswordForm,
} from '@/widgets';
import { useForgotPassword } from './hooks';
import { Stage } from './types';
import { useSearchParams } from 'react-router';

export function ForgotPasswordPage() {
  const {
    stage,
    requestResetPassword,
    confirmResetPasswordCode,
    resetPassword,
  } = useForgotPassword();

  const [searchParams] = useSearchParams();
  const email = searchParams.get('email') ?? '';

  if (stage === Stage.REQUEST) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <RequestResetPasswordForm onSubmit={requestResetPassword} />
      </div>
    );
  }

  if (stage === Stage.CONFIRM_CODE) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <ConfirmResetPasswordCodeForm
          email={email}
          onSubmit={confirmResetPasswordCode}
        />
      </div>
    );
  }

  if (stage === Stage.RESET_PASSWORD) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <ResetPasswordForm email={email} onSubmit={resetPassword} />
      </div>
    );
  }
}
