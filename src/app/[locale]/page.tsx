import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { UpcomingWorlds } from "@/components/hub/UpcomingWorlds";
import { WorldCard } from "@/components/hub/WorldCard";
import { WORLDS } from "@/worlds";
import { pageMetadata } from "@/seo/pageMetadata";
import { loadStory } from "@/worlds/loadStory";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Hub");
  const meta = await getTranslations("Metadata");

  const page = await pageMetadata({
    locale: await getLocale(),
    path: "",
    title: t("title"),
    description: meta("description.hub"),
  });

  // The title template of the layout reaches only the pages below the hub.
  return { ...page, title: { absolute: `${t("title")} · ${meta("siteName")}` } };
}

export default async function HubPage() {
  const t = await getTranslations("Hub");
  const locale = await getLocale();
  const worlds = await Promise.all(
    WORLDS.map(async (world) => ({ world, story: await loadStory(world.id, locale) })),
  );

  return (
    <main className="mx-auto flex w-full max-w-page flex-1 flex-col gap-8 px-4 pb-12 sm:gap-12">
      <div className="grid justify-items-center gap-3 pt-4 text-center sm:pt-12">
        <h1 className="text-2xl sm:text-4xl">{t("heroTitle")}</h1>
        <p className="max-w-reading text-lg">{t("heroText")}</p>
      </div>
      <section className="grid gap-4">
        <h2 className="text-xl">{t("title")}</h2>
        {worlds.map(({ world, story }) => (
          <WorldCard key={world.id} world={world} story={story} />
        ))}
        <UpcomingWorlds />
      </section>
    </main>
  );
}
