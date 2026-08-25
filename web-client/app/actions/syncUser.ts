"use server";

import { auth0 } from "@/lib/auth0";

export async function syncUserAction(email: string, firstName: string, lastName: string, avatarUrl: string) {
    try {
        const { token } = await auth0.getAccessToken();

        const res = await fetch("http://localhost:5056/api/users/sync", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ email, firstName, lastName, avatarUrl })
        });

        if (!res.ok) {
            console.error(`Failed to sync user to Backend: ${res.status} ${res.statusText}`);
            return false;
        }

        return true;
    } catch (err) {
        console.error("Failed to sync user due to token error:", err);
        return false;
    }
}
