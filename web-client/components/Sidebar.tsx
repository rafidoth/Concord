import Link from "next/link";

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-divider h-full flex flex-col p-4 shrink-0">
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
    </aside>
  );
}
