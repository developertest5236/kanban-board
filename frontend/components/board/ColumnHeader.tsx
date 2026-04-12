"use client";

import { useRef, useState } from "react";

interface ColumnHeaderProps {
  title: string;
  cardCount: number;
  onRename: (title: string) => void;
}

export default function ColumnHeader({
  title,
  cardCount,
  onRename,
}: ColumnHeaderProps) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);

  function startEdit() {
    setValue(title);
    setEditing(true);
    setTimeout(() => inputRef.current?.select(), 0);
  }

  function commit() {
    const trimmed = value.trim();
    if (trimmed && trimmed !== title) {
      onRename(trimmed);
    } else {
      setValue(title);
    }
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") commit();
    if (e.key === "Escape") {
      setValue(title);
      setEditing(false);
    }
  }

  return (
    <div className="flex items-center justify-between gap-2 px-3 pt-3 pb-2">
      {editing ? (
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          className="flex-1 rounded border border-blue-primary bg-white px-1.5 py-0.5 text-sm font-semibold text-dark-navy outline-none focus:ring-2 focus:ring-blue-primary/30"
          autoFocus
        />
      ) : (
        <button
          onClick={startEdit}
          className="flex-1 text-left text-sm font-semibold text-dark-navy hover:text-blue-primary transition-colors"
        >
          {title}
        </button>
      )}
      <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-text">
        {cardCount}
      </span>
    </div>
  );
}
