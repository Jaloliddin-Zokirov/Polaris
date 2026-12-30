import { Button } from "@/components/ui/Button";
import type { MiniGameTexts } from "@/worlds/types";
import { CHATS } from "./talk";

type FireChatsProps = {
  texts: MiniGameTexts["conversation"];
  // Positions in CHATS that the player has opened.
  opened: readonly number[];
  onOpen: (chat: number) => void;
};

// Optional: sit with the others and hear them.
export function FireChats({ texts, opened, onOpen }: FireChatsProps) {
  return (
    <div className="grid gap-3">
      {CHATS.map(({ button, line }, index) => (
        <div key={button} className="grid gap-2">
          <Button
            variant="secondary"
            aria-expanded={opened.includes(index)}
            onClick={() => onOpen(index)}
          >
            {texts[button]}
          </Button>
          <p role="status" className="text-star-soft">
            {opened.includes(index) && texts[line]}
          </p>
        </div>
      ))}
    </div>
  );
}
