import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { PlaceholderPage } from "@/components/ui/PlaceholderPage";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Result");
  return { title: t("title") };
}

export default function ResultPage() {
  const t = useTranslations("Result");
  return <PlaceholderPage title={t("title")} />;
}
