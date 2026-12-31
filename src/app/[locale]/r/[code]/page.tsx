import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { InvalidCode } from "@/components/result/InvalidCode";
import { loadFieldNames } from "@/components/result/logic/loadFieldNames";
import { readResult } from "@/components/result/logic/readResult";
import { ResultGate } from "@/components/result/ResultGate";
import { ResultView } from "@/components/result/ResultView";
import { loadStory } from "@/worlds/loadStory";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Result");
  const meta = await getTranslations("Metadata");
  const title = t("title");
  const description = meta("description.result");

  // Results are personal and endless, so search engines are asked to leave them out. Link
  // previews still work: the share image is the file next to this one.
  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: { title, description, siteName: meta("siteName"), type: "website" },
  };
}

// The code is only known from the URL, so reading it has to happen inside <Suspense>.
export default function ResultPage({ params }: PageProps<"/[locale]/r/[code]">) {
  return (
    <Suspense>
      <Result params={params} />
    </Suspense>
  );
}

// Everything on this page is worked out from the code in the address. Nothing is read from a
// server, so a shared link shows the same result in any browser.
async function Result({ params }: Pick<PageProps<"/[locale]/r/[code]">, "params">) {
  const read = readResult((await params).code);
  if (!read.ok) return <InvalidCode error={read.error} />;

  const { result } = read;
  const locale = await getLocale();
  const [story, fieldNames] = await Promise.all([
    loadStory(result.world.id, locale),
    loadFieldNames(locale),
  ]);

  return (
    <main
      data-world={result.world.theme}
      className="mx-auto flex w-full max-w-reading flex-1 flex-col px-4 pb-16"
    >
      <ResultGate
        key={result.code}
        world={result.world}
        code={result.code}
        supplies={result.world.resources.map(({ id }) => story.resources[id])}
      >
        <ResultView result={result} story={story} fieldNames={fieldNames} />
      </ResultGate>
    </main>
  );
}
