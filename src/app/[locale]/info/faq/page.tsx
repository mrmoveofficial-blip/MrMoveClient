import { setRequestLocale } from "next-intl/server";

export default async function FaqPage({ params }: PageProps<"/[locale]/info/faq">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div />;
}
