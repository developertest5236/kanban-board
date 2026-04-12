"use client";

import { useState } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { cn } from "@/lib/utils";
import type { Column as ColumnType, Card as CardType } from "@/lib/types";
import ColumnHeader from "./ColumnHeader";
import CardList from "./CardList";
import AddCardButton from "./AddCardButton";
import CardModal from "./CardModal";

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onUpdateCard: (cardId: string, title: string, details: string) => void;
  onRenameColumn: (columnId: string, title: string) => void;
}

export default function Column({
  column,
  cards,
  onAddCard,
  onDeleteCard,
  onUpdateCard,
  onRenameColumn,
}: ColumnProps) {
  const [addOpen, setAddOpen] = useState(false);

  return (
    <>
      <div
        data-testid={`column-${column.id}`}
        className="flex w-72 shrink-0 flex-col rounded-xl bg-gray-50 shadow-sm"
        style={{ borderTop: "3px solid #ecad0a" }}
      >
        <ColumnHeader
          title={column.title}
          cardCount={cards.length}
          onRename={(title) => onRenameColumn(column.id, title)}
        />

        <Droppable droppableId={column.id} direction="vertical">
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={cn(
                "min-h-16 flex-1 overflow-y-auto px-3 transition-colors",
                snapshot.isDraggingOver && "bg-blue-primary/5"
              )}
              style={{ maxHeight: "calc(100vh - 200px)" }}
            >
              <CardList
                cards={cards}
                columnId={column.id}
                onDeleteCard={onDeleteCard}
                onUpdateCard={onUpdateCard}
              />
              {provided.placeholder}
            </div>
          )}
        </Droppable>

        <div className="px-3 pb-3">
          <AddCardButton onClick={() => setAddOpen(true)} />
        </div>
      </div>

      <CardModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={(title, details) => onAddCard(column.id, title, details)}
        mode="create"
      />
    </>
  );
}
