"use client";

import { UserRound, UserRoundPlus } from "lucide-react";
import type { AuthMode } from "../types";

interface AuthTabsProps {
  mode: AuthMode;
  onChange: (mode: AuthMode) => void;
}

export default function AuthTabs({ mode, onChange }: AuthTabsProps) {
  return (
    <div className="mt-7 grid grid-cols-2 rounded-lg bg-slate-100 p-1">
      {(["login", "signup"] as const).map((tab) => {
        const active = mode === tab;

        return (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            aria-pressed={active}
            className={`flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium capitalize transition-colors cursor-pointer ${
              active
                ? "bg-slate-950 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            {tab === "login" ? (
              <UserRound size={15} />
            ) : (
              <UserRoundPlus size={15} />
            )}
            {tab}
          </button>
        );
      })}
    </div>
  );
}
