import { useLogoutUserMutation } from '@/entities';
import { Button, ROUTES } from '@/shared';
import { useNavigate } from 'react-router';
import { useDisconnect } from 'wagmi';

export function LogoutButton() {
  const navigate = useNavigate();
  const { disconnect } = useDisconnect();
  const { mutate: logout } = useLogoutUserMutation({
    onSuccess: () => {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('walletConnected');
      disconnect();
      navigate(ROUTES.LOGIN, { replace: true });
    },
  });
  return <Button onClick={() => logout()}>Logout</Button>;
}
