
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutDashboard, FileText, Users, FilePlus } from "lucide-react";
import { cn } from "@/lib/utils";

const certificateOptions = [
    { type: "inheritance", title: "উত্তরাধিকার সনদ", href: "/admin/forms?form=inheritance" },
    { type: "family", title: "পারিবারিক সনদ", href: "/admin/forms?form=family" },
    { type: "unmarried", title: "অবিবাহিত সনদ", href: "/admin/forms?form=unmarried" },
    { type: "character", title: "চারিত্রিক সনদ", href: "/admin/forms?form=character" },
    { type: "nationality", title: "নাগরিকত্ব সনদ", href: "/admin/forms?form=nationality" },
    { type: "landless", title: "ভূমিহীন সনদ", href: "/admin/forms?form=landless" },
    { type: "remarriage", title: "পুনঃবিবাহ না হওয়া সনদ", href: "/admin/forms?form=remarriage" },
    { type: "married", title: "বিবাহিত সনদ", href: "/admin/forms?form=married" },
    { type: "widow", title: "বিধবা সনদ", href: "/admin/forms?form=widow" },
    { type: "disability", title: "প্রতিবন্ধী সনদ", href: "/admin/forms?form=disability" },
    { type: "medical", title: "বিনামূল্যে চিকিৎসা", href: "/admin/forms?form=medical" },
    { type: "single-married", title: "একমাত্র বিবাহিত স্ত্রী/স্বামী", href: "/admin/forms?form=single-married" },
    { type: "same-name", title: "একই নামের সনদ", href: "/admin/forms?form=same-name" },
    { type: "trade-license", title: "ট্রেড লাইসেন্স", href: "/admin/forms?form=trade-license" },
];


export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 flex-shrink-0 border-r bg-card p-4 no-print">
      <div className="flex h-full flex-col">
        <h2 className="font-headline text-2xl font-bold text-primary">
          Banupcis
        </h2>
        <nav className="mt-8 flex-1 space-y-4">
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
                href="/admin/forms"
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                  pathname === "/admin/forms" && "bg-accent text-accent-foreground"
                )}
              >
                <FilePlus className="h-5 w-5" />
                <span>সকল ফরম</span>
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
          
          <div>
            <h3 className="mb-2 px-3 text-xs font-semibold uppercase text-muted-foreground">
                আবেদনপত্র
            </h3>
            <ul className="space-y-1">
                 {certificateOptions.map((opt) => (
                   <li key={opt.type}>
                     <Link
                        href={opt.href}
                        className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-card-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                      >
                       <FileText className="h-4 w-4" />
                       <span>{opt.title}</span>
                     </Link>
                   </li>
                 ))}
            </ul>
          </div>
        </nav>
      </div>
    </aside>
  );
}
