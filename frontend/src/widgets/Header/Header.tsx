import { AUCTION_ROUTES, Button, ROUTES } from '@/shared';
import { Link } from 'react-router';
import { Notifications } from '../Notifications';
import { ConnectWallet, LogoutButton } from '@/features';

export function Header() {
  return (
    <header className="bg-white border-b h-16 w-full">
      <div className="container mx-auto h-full">
        <div className="flex items-center justify-between h-full">
          <Link to={ROUTES.HOME}>Main</Link>
          <div className="flex items-center gap-4">
            <ConnectWallet />
            <Link className="ml-4" to={AUCTION_ROUTES.CREATE}>
              <Button>Create Auction</Button>
            </Link>
            <LogoutButton />
            <Notifications />
          </div>
        </div>
      </div>
    </header>
  );
}
