"use client";

import { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Card as CardType } from "@/lib/types";
import CardModal from "./CardModal";

interface CardProps {
  card: CardType;
  index: number;
  columnId: string;
  onDelete: (columnId: string, cardId: string) => void;
  onUpdate: (cardId: string, title: string, details: string) => void;
}

export default function Card({
  card,
  index,
  columnId,
  onDelete,
  onUpdate,
}: CardProps) {
  const [editOpen, setEditOpen] = useState(false);

  return (
    <>
      <Draggable draggableId={card.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            data-testid={`card-${card.id}`}
            className={cn(
              "group relative rounded-lg border border-gray-100 bg-white px-3 py-2.5 shadow-sm transition-shadow",
              snapshot.isDragging
                ? "rotate-1 scale-105 shadow-xl border-blue-primary/30"
                : "hover:shadow-md"
            )}
          >
            <p className="text-sm font-semibold text-dark-navy leading-snug pr-12">
              {card.title}
            </p>
            {card.details && (
              <p className="mt-1 text-xs text-gray-text line-clamp-2 leading-relaxed">
                {card.details}
              </p>
            )}

            <div className="absolute right-2 top-2 flex items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                onClick={() => setEditOpen(true)}
                className="rounded p-1 text-gray-text hover:bg-gray-100 hover:text-blue-primary transition-colors"
                aria-label="Edit card"
              >
                <Pencil className="size-3.5" />
              </button>
              <button
                onClick={() => onDelete(columnId, card.id)}
                className="rounded p-1 text-gray-text hover:bg-red-50 hover:text-red-500 transition-colors"
                aria-label="Delete card"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        )}
      </Draggable>

      <CardModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        onSubmit={(title, details) => onUpdate(card.id, title, details)}
        initialTitle={card.title}
        initialDetails={card.details}
        mode="edit"
      />
    </>
  );
}
