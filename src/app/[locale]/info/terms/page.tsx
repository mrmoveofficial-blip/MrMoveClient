import { setRequestLocale } from "next-intl/server";

export default async function TermsPage({ params }: PageProps<"/[locale]/info/terms">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div />;
}
