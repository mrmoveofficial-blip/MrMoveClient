import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/navigation";
import { LocaleSwitch } from "@/features/locale-switch";

export async function Header() {
  const t = await getTranslations("nav");

  return (
    <header className="bg-brand-blue text-brand-white sticky top-0 z-50 border-b-4 border-brand-black shadow-lego">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <Link href="/" className="font-brand font-black text-2xl text-brand-yellow tracking-tight uppercase select-none">
            Mr.Move
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="font-brand font-bold hover:text-brand-yellow transition-colors text-sm uppercase tracking-wide">
              {t("home")}
            </Link>
            <Link href="/about" className="font-brand font-bold hover:text-brand-yellow transition-colors text-sm uppercase tracking-wide">
              {t("about")}
            </Link>
            <Link href="/tips" className="font-brand font-bold hover:text-brand-yellow transition-colors text-sm uppercase tracking-wide">
              {t("tips")}
            </Link>
            <Link href="/info" className="font-brand font-bold hover:text-brand-yellow transition-colors text-sm uppercase tracking-wide">
              {t("info")}
            </Link>
          </nav>

          <LocaleSwitch />
        </div>
      </div>
    </header>
  );
}
