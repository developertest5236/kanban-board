"use client";

import type { Card as CardType } from "@/lib/types";
import Card from "./Card";

interface CardListProps {
  cards: CardType[];
  columnId: string;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onUpdateCard: (cardId: string, title: string, details: string) => void;
}

export default function CardList({
  cards,
  columnId,
  onDeleteCard,
  onUpdateCard,
}: CardListProps) {
  return (
    <div className="flex flex-col gap-2">
      {cards.map((card, index) => (
        <Card
          key={card.id}
          card={card}
          index={index}
          columnId={columnId}
          onDelete={onDeleteCard}
          onUpdate={onUpdateCard}
        />
      ))}
      {cards.length === 0 && (
        <p className="py-4 text-center text-xs text-gray-text">No cards yet</p>
      )}
    </div>
  );
}
