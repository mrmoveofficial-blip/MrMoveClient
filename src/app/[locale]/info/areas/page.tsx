import { setRequestLocale } from "next-intl/server";

export default async function AreasPage({ params }: PageProps<"/[locale]/info/areas">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div />;
}
