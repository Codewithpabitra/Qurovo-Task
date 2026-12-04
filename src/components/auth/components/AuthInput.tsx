import { Mail, UserRound } from "lucide-react";
import type { AuthInputProps } from "../types";

export default function AuthInput({
  id,
  label,
  placeholder,
  value,
  onChange,
  type = "text",
  autoComplete,
}: AuthInputProps) {
  const Icon = id === "email" ? Mail : UserRound;

  return (
    <div className="space-y-2">
      <label
        htmlFor={id}
        className="flex items-center gap-2 text-sm font-medium text-slate-800"
      >
        <Icon size={15} strokeWidth={1.8} />
        {label}
      </label>

      <input
        id={id}
        type={type}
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
          px-4 py-3
          text-sm text-slate-900
          placeholder:text-slate-400
          outline-none
          transition-all duration-200
          hover:border-slate-300
          focus:border-violet-400
          focus:ring-2 focus:ring-violet-500/10
        "
      />
    </div>
  );
}