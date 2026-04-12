"use client";

import { Plus } from "lucide-react";

interface AddCardButtonProps {
  onClick: () => void;
}

export default function AddCardButton({ onClick }: AddCardButtonProps) {
  return (
    <button
      onClick={onClick}
      className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-gray-200 px-3 py-2 text-sm text-gray-text transition-colors hover:border-blue-primary hover:text-blue-primary"
    >
      <Plus className="size-4" />
      Add card
    </button>
  );
}
