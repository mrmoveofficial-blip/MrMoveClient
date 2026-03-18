import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/navigation";
import { siteConfig } from "@/shared/config/site";

export async function Footer() {
  const tNav    = await getTranslations("nav");
  const tInfo   = await getTranslations("info");
  const tFooter = await getTranslations("footer");

  return (
    <footer className="bg-brand-black text-brand-white border-t-4 border-brand-yellow mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div className="flex flex-col gap-3">
            <span className="font-brand font-black text-2xl text-brand-yellow uppercase tracking-tight">
              Mr.Move
            </span>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href={siteConfig.emailHref}
                className="font-body text-brand-gray-dark hover:text-brand-yellow transition-colors"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.phoneHref}
                className="font-body text-brand-gray-dark hover:text-brand-yellow transition-colors"
              >
                {siteConfig.phone}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-brand font-bold text-xs uppercase tracking-widest text-brand-gray-dark mb-4">
              {tFooter("colPages")}
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/" className="font-body text-sm text-brand-white hover:text-brand-yellow transition-colors">
                  {tNav("home")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="font-body text-sm text-brand-white hover:text-brand-yellow transition-colors">
                  {tNav("about")}
                </Link>
              </li>
              <li>
                <Link href="/tips" className="font-body text-sm text-brand-white hover:text-brand-yellow transition-colors">
                  {tNav("tips")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-brand font-bold text-xs uppercase tracking-widest text-brand-gray-dark mb-4">
              {tFooter("colInfo")}
            </h3>
            <ul className="flex flex-col gap-2">
              {(
                [
                  ["/info/how-it-works", tInfo("howItWorks")],
                  ["/info/pricing",      tInfo("pricing")   ],
                  ["/info/areas",        tInfo("areas")     ],
                  ["/info/faq",          tInfo("faq")       ],
                  ["/info/insurance",    tInfo("insurance") ],
                  ["/info/terms",        tInfo("terms")     ],
                  ["/info/privacy",      tInfo("privacy")   ],
                ] as const
              ).map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-body text-sm text-brand-white hover:text-brand-yellow transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-brand font-bold text-xs uppercase tracking-widest text-brand-gray-dark mb-4">
              {tFooter("colContact")}
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href={siteConfig.emailHref}
                className="font-body text-sm text-brand-white hover:text-brand-yellow transition-colors break-all"
              >
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.phoneHref}
                className="font-body text-sm text-brand-white hover:text-brand-yellow transition-colors"
              >
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-brand-gray-dark text-xs font-body">
            © {new Date().getFullYear()} Mr.Move. {tFooter("rights")}.
          </p>
        </div>

      </div>
    </footer>
  );
}
