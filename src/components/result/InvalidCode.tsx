import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { ResultError } from "./logic/readResult";

// What a visitor sees when the code in the address cannot be shown: what is wrong with it, in
// plain words, and a way on. It is an ordinary page, not an error screen.
export function InvalidCode({ error }: { error: ResultError }) {
  const t = useTranslations("Result.invalid");

  return (
    <main className="mx-auto grid w-full max-w-reading flex-1 place-content-center justify-items-center gap-4 px-4 pb-16 text-center">
      <h1 className="text-3xl">{t("title")}</h1>
      <p className="text-lg">{t(error)}</p>
      <p>{t("hint")}</p>
      <ButtonLink href="/" className="mt-2">
        {t("home")}
      </ButtonLink>
    </main>
  );
}
