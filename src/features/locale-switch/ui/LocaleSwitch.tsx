"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/shared/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/shared/lib/cn";

const LOCALE_LABELS: Record<string, string> = {
  he: "עב",
  en: "EN",
  ru: "RU",
};

export function LocaleSwitch() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleSwitch = (nextLocale: string) => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div className="flex items-center gap-1">
      {routing.locales.map((loc) => (
        <button
          key={loc}
          onClick={() => handleSwitch(loc)}
          className={cn(
            "min-w-[2rem] px-2 py-1 rounded text-sm font-brand font-bold transition-colors",
            loc === locale
              ? "bg-brand-yellow text-brand-black"
              : "text-brand-white hover:text-brand-yellow"
          )}
        >
          {LOCALE_LABELS[loc]}
        </button>
      ))}
    </div>
  );
}
