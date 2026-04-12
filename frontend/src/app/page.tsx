"use client";

import dynamic from "next/dynamic";

const BoardClient = dynamic(
  () => import("@/components/board/BoardClient"),
  { ssr: false }
);

export default function Home() {
  return <BoardClient />;
}
