"use client";

import { ArrowRight } from "lucide-react";
import type { AuthMode } from "../types";

interface AuthFooterProps {
  mode: AuthMode;
  onChange: (mode: AuthMode) => void;
}

export default function AuthFooter({
  mode,
  onChange,
}: AuthFooterProps) {
  const isLogin = mode === "login";

  return (
    <div className="mt-7 flex flex-wrap items-center justify-center gap-1 text-xs text-slate-600">
      <span>
        {isLogin
          ? "Don't have an account?"
          : "Already have an account?"}
      </span>

      <button
        type="button"
        onClick={() => onChange(isLogin ? "signup" : "login")}
        className="ml-1 inline-flex items-center gap-1 font-semibold text-violet-700 hover:text-violet-900 cursor-pointer"
      >
        {isLogin ? "Create an account" : "Login"}
        <ArrowRight size={13} />
      </button>
    </div>
  );
}