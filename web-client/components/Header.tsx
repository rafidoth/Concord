"use client";

import {ThemeSwitcher} from "./ThemeSwitcher";
import {UserAvatarMenu} from "./UserAvatarMenu";
import type {User} from "@auth0/nextjs-auth0/types";

export function Header({user}: { user?: User | null }) {
    return (
        <header className="h-16 flex items-center justify-between px-6 border-b border-divider shrink-0">
            <div className="text-blue-300 font-bold text-xl tracking-tight">Concord</div>

            <div className="flex items-center gap-4">
                <ThemeSwitcher/>

                {user && <UserAvatarMenu user={user} />}
            </div>
        </header>
    );
}
