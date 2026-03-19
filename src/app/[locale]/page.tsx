import { OrderForm } from "@/entities/order-form";
import { setRequestLocale } from "next-intl/server";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <div>
    <OrderForm/>
  </div>;
}
