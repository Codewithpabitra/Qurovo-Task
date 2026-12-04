"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, LoaderCircle, X } from "lucide-react";

export default function DeleteAccountButton() {
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [confirmationText, setConfirmationText] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleClose() {
    if (isLoading) return;

    setIsOpen(false);
    setConfirmationText("");
    setError("");
  }

  async function handleDeleteAccount() {
    if (confirmationText !== "Delete-Account") {
      setError('Please type "Delete-Account" to confirm.');
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/delete", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ confirmationText }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to delete your account.");
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
      >
        <Trash2 size={16} />
        Delete Account
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-account-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2
                id="delete-account-title"
                className="text-xl font-bold text-slate-900"
              >
                Delete your account?
              </h2>

              <button
                type="button"
                onClick={handleClose}
                disabled={isLoading}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 disabled:opacity-50"
              >
                <X size={18} />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              This action is permanent. Your account and associated
              information will be deleted. Type{" "}
              <span className="font-semibold text-red-600">
                Delete-Account
              </span>{" "}
              below to confirm.
            </p>

            <label
              htmlFor="delete-confirmation"
              className="mt-5 block text-sm font-medium text-slate-800"
            >
              Confirmation text
            </label>

            <input
              id="delete-confirmation"
              type="text"
              value={confirmationText}
              onChange={(event) => setConfirmationText(event.target.value)}
              placeholder="Delete-Account"
              autoComplete="off"
              disabled={isLoading}
              className="mt-2 w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-black placeholder:text-slate-400 outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100"
            />

            {error && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={handleClose}
                disabled={isLoading}
                className="flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={
                  isLoading || confirmationText !== "Delete-Account"
                }
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isLoading ? (
                  <LoaderCircle size={16} className="animate-spin" />
                ) : (
                  <Trash2 size={16} />
                )}

                {isLoading ? "Deleting..." : "Delete Account"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}