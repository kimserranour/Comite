"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, FolderClosed, Gavel, Users } from "lucide-react";

import { cn } from "@/helpers/cn";

const NAV_ITEMS = [
  { href: "/committee/cases", label: "Casos en Comité", icon: Gavel },
  { href: "/committee/sessions", label: "Sesiones", icon: CalendarDays },
  { href: "/committee/participants", label: "Participantes", icon: Users },
  { href: "/committee/cases-log", label: "Histórico", icon: FolderClosed },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="bg-sidebar flex w-60 shrink-0 flex-col border-r">
      <div className="flex h-14 shrink-0 items-center gap-2 border-b px-5">
        <div className="bg-primary text-primary-foreground flex size-7 items-center justify-center rounded-md text-xs font-bold">
          B
        </div>
        <span className="text-sm font-semibold tracking-tight">Brel</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-3">
        <p className="text-muted-foreground px-2 pt-2 pb-1 text-[11px] font-medium tracking-wide uppercase">
          Comité
        </p>
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const isActive = pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <Icon className="size-4 shrink-0" />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="text-muted-foreground border-t px-4 py-3 text-[11px]">
        Demo con datos ficticios
      </div>
    </aside>
  );
}
