import {
  useConfirmResetPasswordCodeMutation,
  useRequestResetPasswordMutation,
  useResetPasswordMutation,
} from '@/entities';
import { useState } from 'react';
import { Stage } from '../types';
import { useNavigate, useSearchParams } from 'react-router';
import { ROUTES } from '@/shared';

export function useForgotPassword() {
  const [stage, setStage] = useState<Stage>(Stage.REQUEST);
  const [_, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { mutate: requestResetPassword } = useRequestResetPasswordMutation({
    onSuccess: (_, variables) => {
      setStage(Stage.CONFIRM_CODE);
      setSearchParams({ email: variables.email });
    },
  });

  const { mutate: confirmResetPasswordCode } =
    useConfirmResetPasswordCodeMutation({
      onSuccess: () => {
        setStage(Stage.RESET_PASSWORD);
      },
    });

  const { mutate: resetPassword } = useResetPasswordMutation({
    onSuccess: (_, variables) => {
      navigate(`${ROUTES.LOGIN}?email=${variables.email}`);
    },
  });

  return {
    requestResetPassword,
    confirmResetPasswordCode,
    resetPassword,
    stage,
  };
}
