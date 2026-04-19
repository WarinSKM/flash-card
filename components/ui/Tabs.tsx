"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import { usePathname } from "next/navigation";

export interface Tab {
  label: string;
  href: string;
}

interface TabsProps {
  tabs: Tab[];
}

export default function Tabs({ tabs }: TabsProps) {
  const pathname = usePathname();
  const activeHref = pathname;

  return (
    <div className="inline-flex items-center rounded-full border border-neutral-900 p-50 shadow-primary">
      {tabs.map((tab) => (
        <Link key={tab.href} href={tab.href} className={cn("rounded-full px-200 py-100 text-preset-4-semibold transition-colors", activeHref === tab.href ? "bg-yellow-500 text-neutral-900 border border-neutral-900" : "text-neutral-900")}>
          {tab.label}
        </Link>
      ))}
    </div>
  );
}
