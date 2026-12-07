"use client";

import React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface AppHeaderProps {
  backHref?: string;
  onBack?: () => void;
}

export default function AppHeader({ backHref, onBack }: AppHeaderProps) {
  return (
    <header className="bg-white flex items-center justify-center shrink-0 relative h-14 overflow-hidden">
      {backHref ? (
        <Link
          href={backHref}
          aria-label="뒤로 가기"
          className="absolute left-3 p-2 text-gray-800 z-10"
        >
          <ChevronLeft size={24} />
        </Link>
      ) : onBack ? (
        <button
          type="button"
          onClick={onBack}
          aria-label="뒤로 가기"
          className="absolute left-3 p-2 text-gray-800 z-10"
        >
          <ChevronLeft size={24} />
        </button>
      ) : null}
      <img
        src="/logo.png"
        alt="마음통화"
        className="h-24 object-contain absolute"
      />
    </header>
  );
}
