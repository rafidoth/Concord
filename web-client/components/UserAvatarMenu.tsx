"use client";

import { Dropdown, DropdownItem, DropdownMenu, DropdownPopover, DropdownTrigger } from "@heroui/react";
import type { User } from "@auth0/nextjs-auth0/types";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

export function UserAvatarMenu({ user }: { user: User }) {
    return (
        <Dropdown>
            <DropdownTrigger>
                <div className="flex gap-3">
                    <img
                        src={
                            user.picture ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name ?? "User")}&background=random`
                        }
                        alt={user.name ?? "User avatar"}
                        className="h-8 w-8 shrink-0 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-background"
                        onError={(e) => {
                            e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                user.name ?? "User"
                            )}&background=random`;
                        }}
                    />
                    <div className="flex min-w-0 flex-col items-start justify-start">
                        <span className="w-full truncate text-lg font-medium leading-tight">
                            {user.name}
                        </span>
                        <span
                            className="w-full truncate text-sm text-muted-foreground leading-tight">{user.email}</span>
                    </div>
                </div>
            </DropdownTrigger>
            <DropdownPopover>
                <DropdownMenu aria-label="Profile Actions">
                    <DropdownItem key="profile" className="h-14 gap-2">
                        <ThemeSwitcher />
                    </DropdownItem>

                    <DropdownItem key="logout" href="/auth/logout" className="text-danger">
                        Log Out
                    </DropdownItem>
                </DropdownMenu>
            </DropdownPopover>
        </Dropdown>
    );
}
