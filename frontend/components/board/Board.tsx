"use client";

import { DragDropContext, type DropResult } from "@hello-pangea/dnd";
import type { BoardState } from "@/lib/types";
import ColumnList from "./ColumnList";

interface BoardProps {
  state: BoardState;
  onDragEnd: (result: DropResult) => void;
  onAddCard: (columnId: string, title: string, details: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onUpdateCard: (cardId: string, title: string, details: string) => void;
  onRenameColumn: (columnId: string, title: string) => void;
}

export default function Board({
  state,
  onDragEnd,
  onAddCard,
  onDeleteCard,
  onUpdateCard,
  onRenameColumn,
}: BoardProps) {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <ColumnList
        state={state}
        onAddCard={onAddCard}
        onDeleteCard={onDeleteCard}
        onUpdateCard={onUpdateCard}
        onRenameColumn={onRenameColumn}
      />
    </DragDropContext>
  );
}
