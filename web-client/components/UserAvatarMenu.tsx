"use client";

import {Dropdown, DropdownItem, DropdownMenu, DropdownPopover, DropdownTrigger} from "@heroui/react";
import type {User} from "@auth0/nextjs-auth0/types";

export function UserAvatarMenu({user}: { user: User }) {
    return (
        <Dropdown>
            <DropdownTrigger>
                <img
                    src={user.picture || `https://ui-avatars.com/api/?name=${user.name}&background=random`}
                    alt={user.name || "User avatar"}
                    className="w-8 h-8 rounded-full transition-transform ring-2 ring-primary ring-offset-2 ring-offset-background cursor-pointer"
                />
            </DropdownTrigger>
            <DropdownPopover>
                <DropdownMenu aria-label="Profile Actions">
                    <DropdownItem key="profile" className="h-14 gap-2">
                        <p className="font-semibold">Signed in as</p>
                        <p className="font-semibold text-primary">{user.email}</p>
                    </DropdownItem>
                    <DropdownItem key="logout" href="/auth/logout" className="text-danger">
                        Log Out
                    </DropdownItem>
                </DropdownMenu>
            </DropdownPopover>
        </Dropdown>
    );
}
