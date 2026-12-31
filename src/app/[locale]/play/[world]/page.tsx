import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import { GameRunner } from "@/components/game/GameRunner";
import { findWorld, WORLDS } from "@/worlds";
import { pageMetadata } from "@/seo/pageMetadata";
import { loadStory } from "@/worlds/loadStory";

export function generateStaticParams() {
  return WORLDS.map((world) => ({ world: world.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/play/[world]">): Promise<Metadata> {
  const world = findWorld((await params).world);
  if (!world) notFound();

  const locale = await getLocale();
  const story = await loadStory(world.id, locale);

  return pageMetadata({
    locale,
    path: `/play/${world.id}`,
    title: story.title,
    // A listed world always has a teaser (worlds.test.ts).
    description: story.teaser ?? story.title,
  });
}

// The world id is only known from the URL, so reading it has to happen inside <Suspense>.
export default function PlayPage({ params }: PageProps<"/[locale]/play/[world]">) {
  return (
    <Suspense>
      <Play params={params} />
    </Suspense>
  );
}

async function Play({ params }: Pick<PageProps<"/[locale]/play/[world]">, "params">) {
  const world = findWorld((await params).world);
  if (!world) notFound();
  const story = await loadStory(world.id, await getLocale());

  return (
    <main
      data-world={world.theme}
      className="mx-auto flex w-full max-w-reading flex-1 flex-col gap-6 px-4 pb-10"
    >
      <GameRunner world={world} story={story} />
    </main>
  );
}
