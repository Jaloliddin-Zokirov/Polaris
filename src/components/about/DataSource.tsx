import { useTranslations } from "next-intl";
import { FIELD_FAMILIES } from "@/engine/matching";
import { AboutSection } from "./AboutSection";
import { BulletList } from "./BulletList";
import { ExternalLink } from "./ExternalLink";
import { fieldCounts } from "./fieldCounts";

// The O*NET licence (CC BY 4.0) asks for this wording, these two links and a note on what was
// changed. Keep it in step with docs/DATA.md.
const DATABASE_URL = "https://www.onetcenter.org/database.html";
const LICENCE_URL = "https://creativecommons.org/licenses/by/4.0/";

export function DataSource() {
  const t = useTranslations("About.data");
  const counts = fieldCounts(FIELD_FAMILIES);

  return (
    <AboutSection title={t("title")}>
      <p>
        {t.rich("attribution", {
          database: (words) => <ExternalLink href={DATABASE_URL}>{words}</ExternalLink>,
          licence: (words) => <ExternalLink href={LICENCE_URL}>{words}</ExternalLink>,
        })}
      </p>
      <h3 className="text-xl">{t("changesTitle")}</h3>
      <BulletList items={[t("selection", counts), t("averaging"), t("renaming"), t("dropped")]} />
    </AboutSection>
  );
}
