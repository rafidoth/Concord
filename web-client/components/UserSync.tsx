"use client";

import { useEffect } from "react";
import { syncUserAction } from "@/app/actions/syncUser";
import type { User } from "@auth0/nextjs-auth0/types";

export default function UserSync({ user }: { user?: User | null }) {
    useEffect(() => {
        if (!user) return;

        const userId = user.sub;
        const hasSynced = sessionStorage.getItem(`synced_${userId}`);
        const defaultAvatar = `https://ui-avatars.com/api/`
            + `?name=${encodeURIComponent(user.name ?? "User")}`
            + `&background=random`

        if (!hasSynced) {
            syncUserAction(
                user.email || "",
                user.given_name || user.name || "",
                user.family_name || "",
                user.picture || defaultAvatar
            ).then((success) => {
                if (success) {
                    sessionStorage.setItem(`synced_${userId}`, "true");
                }
            });
        }
    }, [user]);

    return null;
}
