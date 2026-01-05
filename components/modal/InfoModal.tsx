"use client";

import { RefObject } from "react";
import IconColorButton from "../button/IconColorButton";

interface InfoModalProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title?: string;
  message: string;
  onConfirm: () => void;
  onCancel?: () => void;
}

const InfoModal = ({
  dialogRef,
  title = "Information",
  message,
  onConfirm,
  onCancel,
}: InfoModalProps) => {
  return (
    <dialog
      ref={dialogRef}
      className="modal p-2 m-auto rounded-md md:min-w-[500px]"
    >
      <div className="modal-box bg-white h-full w-full md:h-4/5 m-auto rounded-md">
        <button
          onClick={onCancel}
          className="btn z-10 btn-sm btn-circle btn-ghost text-zinc-400 absolute right-2 top-2 py-1 px-2 cursor-pointer"
        >
          ✕
        </button>

        <div className="p-5 flex flex-col gap-2 w-full">
          <h3 className="font-bold text-lg mb-2">{title}</h3>
          <p className="text-sm text-gray-600 mb-6">{message}</p>
        </div>

        <div className="flex justify-end gap-3">
          <IconColorButton
            name="Accepter"
            variant="default"
            onClick={onConfirm}
          />
        </div>
      </div>
    </dialog>
  );
};

export default InfoModal;
