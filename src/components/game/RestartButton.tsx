"use client";

import { useLayoutEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

// "Start over", with a question first because it throws the play away.
export function RestartButton({ onRestart }: { onRestart: () => void }) {
  const t = useTranslations("Game");
  const [asking, setAsking] = useState(false);

  // Next.js keeps a left page hidden instead of removing it: close the question on leaving.
  useLayoutEffect(() => () => setAsking(false), []);

  return (
    <>
      <Button variant="ghost" onClick={() => setAsking(true)}>
        {t("restart")}
      </Button>
      <Modal open={asking} onClose={() => setAsking(false)} title={t("restartTitle")}>
        <p>{t("restartText")}</p>
        <div className="flex flex-wrap justify-end gap-3">
          <Button variant="secondary" onClick={() => setAsking(false)}>
            {t("cancel")}
          </Button>
          <Button
            onClick={() => {
              setAsking(false);
              onRestart();
            }}
          >
            {t("restart")}
          </Button>
        </div>
      </Modal>
    </>
  );
}
