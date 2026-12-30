import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Hub");
  return { title: t("title") };
}

export default function HubPage() {
  const t = useTranslations("Hub");
  return <PlaceholderPage title={t("title")} />;
}
