"use client";

import type { BoardState } from "@/lib/types";
import Column from "./Column";

interface ColumnListProps {
  state: BoardState;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onUpdateCard: (cardId: string, title: string, details: string) => void;
  onRenameColumn: (columnId: string, title: string) => void;
}

export default function ColumnList({
  state,
  onAddCard,
  onDeleteCard,
  onUpdateCard,
  onRenameColumn,
}: ColumnListProps) {
  return (
    <div className="flex gap-4 h-full">
      {state.columnOrder.map((columnId) => {
        const column = state.columns[columnId];
        const cards = column.cardIds.map((id) => state.cards[id]);
        return (
          <Column
            key={column.id}
            column={column}
            cards={cards}
            onAddCard={onAddCard}
            onDeleteCard={onDeleteCard}
            onUpdateCard={onUpdateCard}
            onRenameColumn={onRenameColumn}
          />
        );
      })}
    </div>
  );
}
