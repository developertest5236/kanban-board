"use client";

import { useState } from "react";
import type { DropResult } from "@hello-pangea/dnd";
import type { BoardState } from "@/lib/types";
import { initialBoardState } from "@/lib/data";
import { generateId } from "@/lib/utils";
import Board from "./Board";

export default function BoardClient() {
  const [state, setState] = useState<BoardState>(initialBoardState);

  function onDragEnd(result: DropResult) {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    )
      return;

    const sourceCol = state.columns[source.droppableId];
    const destCol = state.columns[destination.droppableId];

    if (sourceCol.id === destCol.id) {
      const newCardIds = Array.from(sourceCol.cardIds);
      newCardIds.splice(source.index, 1);
      newCardIds.splice(destination.index, 0, draggableId);
      setState((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [sourceCol.id]: { ...sourceCol, cardIds: newCardIds },
        },
      }));
    } else {
      const sourceIds = Array.from(sourceCol.cardIds);
      const destIds = Array.from(destCol.cardIds);
      sourceIds.splice(source.index, 1);
      destIds.splice(destination.index, 0, draggableId);
      setState((prev) => ({
        ...prev,
        columns: {
          ...prev.columns,
          [sourceCol.id]: { ...sourceCol, cardIds: sourceIds },
          [destCol.id]: { ...destCol, cardIds: destIds },
        },
      }));
    }
  }

  function addCard(columnId: string, title: string, details: string) {
    const id = generateId();
    setState((prev) => ({
      ...prev,
      cards: { ...prev.cards, [id]: { id, title, details } },
      columns: {
        ...prev.columns,
        [columnId]: {
          ...prev.columns[columnId],
          cardIds: [...prev.columns[columnId].cardIds, id],
        },
      },
    }));
  }

  function deleteCard(columnId: string, cardId: string) {
    setState((prev) => {
      const { [cardId]: _, ...remainingCards } = prev.cards;
      return {
        ...prev,
        cards: remainingCards,
        columns: {
          ...prev.columns,
          [columnId]: {
            ...prev.columns[columnId],
            cardIds: prev.columns[columnId].cardIds.filter((id) => id !== cardId),
          },
        },
      };
    });
  }

  function updateCard(cardId: string, title: string, details: string) {
    setState((prev) => ({
      ...prev,
      cards: { ...prev.cards, [cardId]: { ...prev.cards[cardId], title, details } },
    }));
  }

  function renameColumn(columnId: string, title: string) {
    setState((prev) => ({
      ...prev,
      columns: {
        ...prev.columns,
        [columnId]: { ...prev.columns[columnId], title },
      },
    }));
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <header className="shrink-0 border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div
            className="h-6 w-1 rounded-full"
            style={{ backgroundColor: "#ecad0a" }}
          />
          <h1 className="text-lg font-bold tracking-tight text-dark-navy">
            Kanban Board
          </h1>
        </div>
      </header>

      <main className="flex-1 overflow-x-auto p-6">
        <Board
          state={state}
          onDragEnd={onDragEnd}
          onAddCard={addCard}
          onDeleteCard={deleteCard}
          onUpdateCard={updateCard}
          onRenameColumn={renameColumn}
        />
      </main>
    </div>
  );
}
