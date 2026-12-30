"use client";

import { useState } from "react";
import { SceneCard } from "@/components/game/SceneCard";
import { Button } from "@/components/ui/Button";
import type { MiniGameProps } from "../types";
import { FireChats } from "./FireChats";
import { scoreConversation } from "./scoreConversation";
import { ROUNDS, type Reply } from "./talk";

// Talk with a tired companion, then, if you like, sit with the others.
export function Conversation({ texts, takeFocus, onComplete }: MiniGameProps<"conversation">) {
  // Past the last round the player is at the fire.
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<Reply | null>(null);
  const [listening, setListening] = useState(0);
  const [chats, setChats] = useState<number[]>([]);

  const round = ROUNDS[step];
  const finish = () => onComplete(scoreConversation({ listening, chats: chats.length }));

  const pick = (reply: Reply) => {
    setPicked(reply);
    if (reply.listens) setListening(listening + 1);
  };

  const goOn = () => {
    setStep(step + 1);
    setPicked(null);
  };

  return (
    // A new key per step moves the focus to the title, because the pressed button is gone.
    <SceneCard
      key={step}
      title={texts.title}
      text={round ? texts[round.line] : texts.fire}
      takeFocus={takeFocus || step > 0}
    >
      {round && !picked && (
        <div className="grid gap-3">
          {round.replies.map((reply) => (
            <Button key={reply.reply} variant="secondary" onClick={() => pick(reply)}>
              {texts[reply.reply]}
            </Button>
          ))}
          <Button variant="ghost" className="justify-self-start" onClick={finish}>
            {texts.leave}
          </Button>
        </div>
      )}
      {round && picked && (
        <div className="grid justify-items-start gap-4">
          <p className="text-star-muted">{texts[picked.reply]}</p>
          <p role="status" className="text-lg">
            {texts[picked.answer]}
          </p>
          <Button autoFocus onClick={goOn}>
            {texts.next}
          </Button>
        </div>
      )}
      {!round && (
        <>
          <FireChats
            texts={texts}
            opened={chats}
            onOpen={(chat) => setChats(chats.includes(chat) ? chats : [...chats, chat])}
          />
          <Button className="justify-self-start" onClick={finish}>
            {texts.continue}
          </Button>
        </>
      )}
    </SceneCard>
  );
}
