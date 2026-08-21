import Link from "next/link";
import {User} from "@auth0/nextjs-auth0/types";
import {UserAvatarMenu} from "@/components/UserAvatarMenu";

export function Sidebar({user}: { user?: User | null }) {
    return (
        <aside className="w-64 border-r border-divider h-full flex flex-col justify-between p-4 shrink-0">
            <div>
                <div className="text-blue-300 font-bold text-3xl mb-4 tracking-tight">Concord</div>
                <nav className="flex flex-col gap-2">
                    <Link
                        href="/"
                        className="px-4 py-2 hover:bg-default-100 rounded-md transition-colors text-foreground font-medium"
                    >
                        Dashboard
                    </Link>
                    <Link
                        href="/notes"
                        className="px-4 py-2 hover:bg-default-100 rounded-md transition-colors text-foreground font-medium"
                    >
                        Notes
                    </Link>
                </nav>
            </div>
            <div className="flex flex-col gap-2">
                {user && <UserAvatarMenu user={user}/>}
            </div>
        </aside>
    );
}
