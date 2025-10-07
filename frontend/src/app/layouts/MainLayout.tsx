import { Header } from "@/widgets";
import { Outlet } from "react-router";
import styles from './MainLayout.module.css';
import { twMerge } from "tailwind-merge";

export function MainLayout() {
  const mainStyles = twMerge(styles.content, 'container mx-auto');
  return <div>
    <Header />
    <main className={mainStyles}>
      <Outlet />
    </main>
  </div>
}