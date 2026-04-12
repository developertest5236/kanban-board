"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface CardModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (title: string, details: string) => void;
  initialTitle?: string;
  initialDetails?: string;
  mode: "create" | "edit";
}

export default function CardModal({
  open,
  onClose,
  onSubmit,
  initialTitle = "",
  initialDetails = "",
  mode,
}: CardModalProps) {
  const [title, setTitle] = useState(initialTitle);
  const [details, setDetails] = useState(initialDetails);

  useEffect(() => {
    if (open) {
      setTitle(initialTitle);
      setDetails(initialDetails);
    }
  }, [open, initialTitle, initialDetails]);

  function handleOpenChange(isOpen: boolean) {
    if (!isOpen) onClose();
  }

  function handleSubmit() {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    onSubmit(trimmedTitle, details.trim());
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="sm:max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="text-dark-navy">
            {mode === "create" ? "New card" : "Edit card"}
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-3 py-1">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-gray-text uppercase tracking-wide">
              Title
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Card title"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
              }}
              autoFocus
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-gray-text uppercase tracking-wide">
              Details
            </label>
            <Textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Add details (optional)"
              rows={4}
              className="resize-none"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={onClose} size="sm">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!title.trim()}
            size="sm"
            className="bg-purple-secondary text-white hover:bg-purple-secondary/90"
          >
            {mode === "create" ? "Add card" : "Save"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
