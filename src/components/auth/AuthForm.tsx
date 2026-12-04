
"use client";

import { useState, type FormEvent } from "react";
import { ArrowRightToLine } from "lucide-react";

import type { AuthMode } from "./types";

import AuthHeader from "./components/AuthHeader";
import AuthTabs from "./components/AuthTabs";
import AuthInput from "./components/AuthInput";
import PasswordInput from "./components/PasswordInput";
import AuthFooter from "./components/AuthFooter";

export default function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState("");

  const isLogin = mode === "login";

  function handleModeChange(nextMode: AuthMode) {
    setMode(nextMode);
    setError("");
    setPassword("");
    setConfirmPassword("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (mode === "signup") {
      if (!name.trim()) {
        setError("Please enter your full name.");
        return;
      }

      if (password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }

    // API integration will be implemented next.
  }

  return (
    <div className="w-full">
      <AuthHeader
        title="Welcome to ABC"
        description="Sign in to your account or create a new one."
      />

      <AuthTabs
        mode={mode}
        onChange={handleModeChange}
      />

      <form
        onSubmit={handleSubmit}
        className="mt-7 space-y-5"
        noValidate
      >
        {!isLogin && (
          <AuthInput
            id="name"
            label="Full Name"
            placeholder="Enter your full name"
            value={name}
            onChange={setName}
            autoComplete="name"
          />
        )}

        <AuthInput
          id="email"
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={setEmail}
          autoComplete="email"
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-800">
              Password
            </span>

            {isLogin && (
              <button
                type="button"
                onClick={() =>
                  setError("Password recovery is not available yet.")
                }
                className="text-xs font-semibold text-violet-700 hover:text-violet-900"
              >
                Forgot password?
              </button>
            )}
          </div>

          <PasswordInput
            id="password"
            label=""
            placeholder="Enter your password"
            value={password}
            onChange={setPassword}
            autoComplete={
              isLogin ? "current-password" : "new-password"
            }
          />
        </div>

        {!isLogin && (
          <PasswordInput
            id="confirmPassword"
            label="Confirm Password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            autoComplete="new-password"
          />
        )}

        {error && (
          <p
            role="alert"
            className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-violet-700 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:from-violet-800 hover:to-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 cursor-pointer"
        >
          <ArrowRightToLine size={16} />
          {isLogin ? "Login" : "Create Account"}
        </button>
      </form>

      <AuthFooter
        mode={mode}
        onChange={handleModeChange}
      />
    </div>
  );
}