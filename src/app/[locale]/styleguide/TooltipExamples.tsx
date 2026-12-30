import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Tooltip } from "@/components/ui/Tooltip";
import type { Samples } from "./samples";
import { Example } from "./StyleguideSection";

export function TooltipExamples({ samples }: { samples: Samples }) {
  return (
    <>
      <Example label="Tooltip · hover, focus or tap · it stays on screen near an edge">
        <div className="flex flex-wrap justify-between gap-4">
          <Tooltip content={samples.tooltipText}>{samples.tooltipTrigger}</Tooltip>
          <Tooltip content={samples.tooltipText}>{samples.tooltipTrigger}</Tooltip>
          <Tooltip content={samples.tooltipText}>{samples.tooltipTrigger}</Tooltip>
        </div>
      </Example>

      <Example label="LanguageSwitcher (the same one as in the header)">
        <div className="flex">
          <LanguageSwitcher />
        </div>
      </Example>
    </>
  );
}
