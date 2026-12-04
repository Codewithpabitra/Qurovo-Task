"use client";

import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import type { PasswordInputProps } from "../types";

export default function PasswordInput({
  id,
  label,
  placeholder,
  value,
  onChange,
  autoComplete,
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={id}
          className="flex items-center gap-2 text-sm font-medium text-slate-800"
        >
          <LockKeyhole size={15} strokeWidth={1.8} />
          {label}
        </label>
      )}

      <div className="relative">
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          required
          className="
            w-full
            rounded-lg
            border border-slate-200
            bg-white
            px-4 py-3 pr-11
            text-sm text-slate-900
            placeholder:text-slate-400
            outline-none
            transition-all duration-200
            hover:border-slate-300
            focus:border-violet-400
            focus:ring-2 focus:ring-violet-500/10
          "
        />

        <button
          type="button"
          onClick={() => setVisible((previous) => !previous)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="
            absolute right-3 top-1/2
            -translate-y-1/2
            text-slate-400
            transition-colors
            hover:text-slate-700
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-violet-500
            rounded
          "
        >
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
    </div>
  );
}