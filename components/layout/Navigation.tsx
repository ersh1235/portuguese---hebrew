"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookOpen, Mic, MessageSquare, Settings, MessagesSquare } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useT } from "@/lib/i18n/translations";

const NAV_ITEMS = [
  { href: "/", icon: LayoutDashboard, key: "dashboard" as const },
  { href: "/flashcards", icon: BookOpen, key: "flashcards" as const },
  { href: "/pronunciation", icon: Mic, key: "pronunciation" as const },
  { href: "/conversation", icon: MessagesSquare, key: "conversation" as const },
  { href: "/scenario", icon: MessageSquare, key: "scenario" as const },
  { href: "/settings", icon: Settings, key: "settings" as const },
];

export function Navigation() {
  const pathname = usePathname();
  const { sourceLanguage } = useStore();
  const T = useT(sourceLanguage);

  return (
    <>
      {/* Desktop sidebar */}
      <nav className="hidden md:flex flex-col w-64 h-screen bg-white/70 backdrop-blur-xl border-r border-white/30 p-5 sticky top-0 shrink-0 shadow-sm">
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-charcoal">
            Fala<span className="text-terracotta">Aí</span>
          </h1>
          <p className="text-xs text-charcoal/50 mt-0.5">Learn Portuguese</p>
        </div>

        <ul className="flex flex-col gap-1 flex-1">
          {NAV_ITEMS.map(({ href, icon: Icon, key }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
                    active
                      ? "bg-terracotta text-white shadow-md"
                      : "text-charcoal/70 hover:bg-charcoal/5 hover:text-charcoal"
                  )}
                >
                  <Icon size={18} />
                  {T.nav[key]}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Region badge */}
        <RegionBadge />
      </nav>

      {/* Mobile bottom bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/80 backdrop-blur-xl border-t border-white/30 flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map(({ href, icon: Icon, key }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                active ? "text-terracotta" : "text-charcoal/50 hover:text-charcoal"
              )}
            >
              <Icon size={20} />
              <span className="hidden sm:block">{T.nav[key]}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

function RegionBadge() {
  const { targetRegion } = useStore();
  const isPT = targetRegion === "PT";
  return (
    <div
      className={cn(
        "mt-4 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2",
        isPT ? "bg-terracotta/10 text-terracotta-600" : "bg-gold/10 text-gold-600"
      )}
    >
      <span>{isPT ? "🇵🇹" : "🇧🇷"}</span>
      <span>{isPT ? "Portugal" : "Brazil"}</span>
    </div>
  );
}
