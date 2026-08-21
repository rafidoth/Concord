"use client";

import Link from "next/link";
import {usePathname} from "next/navigation";
import {User} from "@auth0/nextjs-auth0/types";
import {UserAvatarMenu} from "@/components/UserAvatarMenu";
import {Database, FileText, FolderOpen, Home, Users} from "lucide-react";

const SIDEBAR_LINKS = [
    {name: "Home", href: "/", icon: Home},
    {name: "My Question Sets", href: "/question-sets", icon: FolderOpen},
    {name: "Tests", href: "/tests", icon: FileText},
    {name: "Question Bank", href: "/question-bank", icon: Database},
    {name: "People", href: "/people", icon: Users},
];

export function Sidebar({user}: { user?: User | null }) {
    const pathname = usePathname();

    return (
        <aside className="w-64 border-r border-divider h-full flex flex-col justify-between p-4 shrink-0 bg-background">
            <div>
                <div className="text-primary font-bold text-3xl mb-8 tracking-tight px-4">Concord</div>
                <nav className="flex flex-col gap-1">
                    {SIDEBAR_LINKS.map((link) => {
                        const isActive = pathname === link.href || pathname?.startsWith(`${link.href}/`) && link.href !== "/";
                        const Icon = link.icon;

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors font-medium text-sm
                                    ${isActive
                                    ? "bg-primary text-white shadow-sm"
                                    : "text-foreground/80 hover:bg-default-100 hover:text-foreground"
                                }
                                `}
                            >
                                <Icon className="w-5 h-5"/>
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-divider mt-4">
                {user && <UserAvatarMenu user={user}/>}
            </div>
        </aside>
    );
}
