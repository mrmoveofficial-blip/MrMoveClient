import { setRequestLocale } from "next-intl/server";

export default async function InfoPage({ params }: PageProps<"/[locale]/info">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div />;
}
