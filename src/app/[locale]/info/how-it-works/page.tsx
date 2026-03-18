import { setRequestLocale } from "next-intl/server";

export default async function HowItWorksPage({ params }: PageProps<"/[locale]/info/how-it-works">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div />;
}
