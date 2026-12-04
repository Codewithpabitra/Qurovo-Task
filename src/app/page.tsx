import { redirect } from "next/navigation";

import { getCurrentUser } from "@/lib/current-user";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthForm from "@/components/auth/AuthForm";

export default async function HomePage() {
  const user = await getCurrentUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <AuthLayout>
      <AuthForm />
    </AuthLayout>
  );
}
