import { Suspense } from "react";
import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/current-user";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthForm from "@/components/auth/AuthForm";

async function AuthPageContent() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return <AuthForm />;
}

export default function HomePage() {
  return (
    <AuthLayout>
      <Suspense
        fallback={
          <div className="flex min-h-64 items-center justify-center">
            <p className="text-sm text-slate-500">Loading...</p>
          </div>
        }
      >
        <AuthPageContent />
      </Suspense>
    </AuthLayout>
  );
}