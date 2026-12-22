"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Avatar } from "@/components/ui/Avatar/Avatar";
import { cn } from "@/components/ui/cn";
import { useCloseFocus } from "@/components/ui/hooks/useCloseFocus";
import { Icon } from "@/components/ui/Icon/Icon";
import { menuItem, menuPanel } from "@/components/ui/Select/Select";

export type AccountUser = {
  name?: string | null;
  email: string;
};

export type AccountMenuProps = {
  user: AccountUser;
  onSignOut: () => void;
};

export function AccountMenu({ user, onSignOut }: AccountMenuProps) {
  const { trackProps, contentProps } = useCloseFocus();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label="Account menu"
        className="group cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-600"
        {...trackProps}
      >
        <Avatar name={user.name} email={user.email} />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={4}
          collisionPadding={8}
          className={cn(menuPanel, "max-w-64")}
          {...trackProps}
          {...contentProps}
        >
          <DropdownMenu.Label className="px-2 pt-1 pb-2">
            {user.name && (
              <span className="block truncate text-sm font-medium text-neutral-900">
                {user.name}
              </span>
            )}
            <span className="block truncate text-xs text-neutral-600">{user.email}</span>
          </DropdownMenu.Label>
          {/* TODO: there is no login yet. When the AppBar goes on a real page, hide "Sign out" (this
              separator and the item) until sign-out works. Storybook keeps showing it. */}
          <DropdownMenu.Separator className="mb-1 h-px bg-neutral-200" />
          <DropdownMenu.Item onSelect={() => onSignOut()} className={cn(menuItem, "max-sm:h-11")}>
            <Icon name="log-out" size="sm" className="text-current" />
            Sign out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
