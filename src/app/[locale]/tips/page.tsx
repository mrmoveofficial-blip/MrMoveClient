import { setRequestLocale } from "next-intl/server";

export default async function TipsPage({ params }: PageProps<"/[locale]/tips">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div />;
}
