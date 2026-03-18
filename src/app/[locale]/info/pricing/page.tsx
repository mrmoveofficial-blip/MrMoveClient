import { setRequestLocale } from "next-intl/server";

export default async function PricingPage({ params }: PageProps<"/[locale]/info/pricing">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div />;
}
