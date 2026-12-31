"use client";

import { useState, useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { formatCode } from "@/engine/codec";
import { getPathname } from "@/i18n/navigation";
import { ResultSection } from "./ResultSection";

// Whether the browser has its own share sheet (phones, mostly). It never changes while the page
// is open, and the server cannot know it, so it starts as "no".
const neverChanges = () => () => {};
const hasShareSheet = () => typeof navigator.share === "function";
const noShareSheet = () => false;

type CopyState = "idle" | "copied" | "failed";

// Copy the link, or hand it to the phone's share sheet. The link keeps the sender's language
// (/uz/r/<code>): link previews have no language of their own and would otherwise be English.
export function ShareActions({ code }: { code: string }) {
  const t = useTranslations("Result.share");
  const locale = useLocale();
  const canShare = useSyncExternalStore(neverChanges, hasShareSheet, noShareSheet);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [link, setLink] = useState("");

  const currentLink = () => window.location.origin + getPathname({ href: `/r/${code}`, locale });

  async function copyLink() {
    setLink(currentLink());
    try {
      await navigator.clipboard.writeText(currentLink());
      setCopyState("copied");
    } catch {
      // No clipboard access (an embedded browser, an old phone): show the link to copy by hand.
      setCopyState("failed");
    }
  }

  async function shareLink() {
    try {
      await navigator.share({ text: t("shareText"), url: currentLink() });
    } catch (error) {
      // The player closed the share sheet: nothing to do. Any other failure (an embedded browser
      // that refuses to share) falls back to copying the link.
      if (error instanceof DOMException && error.name === "AbortError") return;
      await copyLink();
    }
  }

  return (
    <ResultSection title={t("title")} text={t("text")}>
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={copyLink}>
          {t("copy")}
        </Button>
        {canShare && (
          <Button variant="secondary" onClick={shareLink}>
            {t("share")}
          </Button>
        )}
      </div>

      <p role="status" className="text-sm wrap-anywhere empty:hidden">
        {copyState === "copied" && t("copied")}
        {copyState === "failed" && `${t("copyFailed")} ${link}`}
      </p>

      <p className="text-sm text-star-muted">
        {t("code")} <span className="font-medium text-star-soft">{formatCode(code)}</span>
      </p>
    </ResultSection>
  );
}
