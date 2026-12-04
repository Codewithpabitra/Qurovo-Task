import { Suspense } from "react";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/current-user";
import LogoutButton from "@/components/dashboard/LogoutButton";
import DeleteAccountButton from "@/components/dashboard/DeleteAccountButton";

async function DashboardContent() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <section className="flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome, {user.name}!
        </h1>

        <p className="text-slate-600">
          You are successfully logged in to Qurovo.
        </p>

        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-500">Email address</p>
          <p className="mt-1 font-medium text-slate-900">{user.email}</p>
        </div>

        <LogoutButton />
        <DeleteAccountButton />
      </section>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center">
          <p className="text-slate-600">Loading dashboard...</p>
        </main>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}