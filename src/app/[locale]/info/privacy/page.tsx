import { setRequestLocale } from "next-intl/server";

export default async function PrivacyPage({ params }: PageProps<"/[locale]/info/privacy">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div />;
}
