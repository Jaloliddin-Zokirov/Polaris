import { useTranslations } from "next-intl";

// Stand-in body for routes whose real content comes in later tickets.
export function PlaceholderPage({ title }: { title: string }) {
  const t = useTranslations("Common");

  return (
    <main className="grid min-h-[70vh] place-content-center gap-2 text-center">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p>{t("comingSoon")}</p>
    </main>
  );
}
