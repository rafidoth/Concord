"use client";

import {useEffect} from "react";
import {syncUserAction} from "@/app/actions/syncUser";
import type {User} from "@auth0/nextjs-auth0/types";

export default function UserSync({user}: { user?: User | null }) {
    useEffect(() => {
        if (!user) return;

        const userId = user.sub;
        const hasSynced = sessionStorage.getItem(`synced_${userId}`);

        if (!hasSynced) {
            syncUserAction(
                user.email || "",
                user.given_name || user.name || "",
                user.family_name || "",
                user.picture || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name ?? "User")}&background=random`
            ).then((success) => {
                if (success) {
                    sessionStorage.setItem(`synced_${userId}`, "true");
                }
            });
        }
    }, [user]);

    return null;
}
