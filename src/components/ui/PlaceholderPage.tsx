import { useTranslations } from "next-intl";

// Stand-in body for routes whose real content comes in later tickets.
export function PlaceholderPage({ title }: { title: string }) {
  const t = useTranslations("Common");

  return (
    <main className="grid flex-1 place-content-center gap-3 px-4 text-center">
      <h1 className="text-3xl">{title}</h1>
      <p>{t("comingSoon")}</p>
    </main>
  );
}
