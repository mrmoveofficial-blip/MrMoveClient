import { setRequestLocale } from "next-intl/server";

export default async function InsurancePage({ params }: PageProps<"/[locale]/info/insurance">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div />;
}
