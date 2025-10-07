import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  RegistrationPage,
  MainPage,
  CreateAuctionPage,
  AuctionPage,
  LoginPage,
  ForgotPasswordPage,
} from '@/pages';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { AUCTION_ROUTES, ROUTES } from '@/shared';
import { MainLayout } from './layouts';
import { WagmiProvider } from 'wagmi';
import { wagmiConfig } from './configs';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit';

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    Component: MainLayout,
    children: [
      {
        path: ROUTES.HOME,
        Component: MainPage,
      },
      {
        path: AUCTION_ROUTES.ROOT,
        children: [
          {
            path: AUCTION_ROUTES.CREATE,
            Component: CreateAuctionPage,
          },
          {
            path: AUCTION_ROUTES.AUCTION,
            Component: AuctionPage,
          },
        ],
      },
    ],
  },
  {
    path: ROUTES.REGISTRATION,
    Component: RegistrationPage,
  },
  {
    path: ROUTES.LOGIN,
    Component: LoginPage,
  },
  {
    path: ROUTES.FORGOT_PASSWORD,
    Component: ForgotPasswordPage,
  },
]);

export function App() {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <RouterProvider router={router} />
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
