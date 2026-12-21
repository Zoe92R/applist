import {
  AccountMenu,
  type AccountMenuProps,
} from "@/components/layout/AccountMenu/AccountMenu";
import { Logo } from "@/components/ui/Logo/Logo";

export type AppBarProps = AccountMenuProps;

export function AppBar({ user, onSignOut }: AppBarProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4 sm:px-6 lg:px-8">
      <Logo />
      <AccountMenu user={user} onSignOut={onSignOut} />
    </header>
  );
}
