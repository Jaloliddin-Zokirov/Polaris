import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";

// What a visitor sees at an address that is not on the site, in the language of the address.
export default function NotFound() {
  const t = useTranslations("NotFound");

  return (
    <main className="mx-auto grid w-full max-w-reading flex-1 place-content-center justify-items-center gap-4 px-4 pb-16 text-center">
      <h1 className="text-3xl">{t("title")}</h1>
      <p className="text-lg">{t("text")}</p>
      <ButtonLink href="/" className="mt-2">
        {t("home")}
      </ButtonLink>
    </main>
  );
}
