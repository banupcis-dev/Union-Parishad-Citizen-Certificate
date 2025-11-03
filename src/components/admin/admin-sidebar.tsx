
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 border-r bg-card p-4 no-print">
      <div className="flex h-full flex-col">
        <h2 className="font-headline text-2xl font-bold text-primary">
          Banupcis
        </h2>
        <nav className="mt-8 flex-1">
          <ul className="space-y-2">
            <li>
              <Link
                href="/admin/dashboard"
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                  pathname === "/admin/dashboard" && "bg-accent text-accent-foreground"
                )}
              >
                <LayoutDashboard className="h-5 w-5" />
                <span>ড্যাশবোর্ড</span>
              </Link>
            </li>
             <li>
              <Link
                href="/"
                className="flex items-center gap-3 rounded-md px-3 py-2 text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Home className="h-5 w-5" />
                <span>মূল পাতা</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
}
