"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import type { Samples } from "./samples";
import { Example } from "./StyleguideSection";

export function ModalExample({ samples }: { samples: Samples }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Example label="Modal · a bottom sheet on phones, a centred dialog from 640 px">
      <div>
        <Button variant="secondary" onClick={() => setOpen(true)}>
          {samples.modalTitle}
        </Button>
      </div>

      <Modal open={open} onClose={close} title={samples.modalTitle}>
        <p>{samples.modalText}</p>
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={close}>
            {samples.modalCancel}
          </Button>
          <Button onClick={close}>{samples.modalConfirm}</Button>
        </div>
      </Modal>
    </Example>
  );
}
