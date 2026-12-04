import AuthLayout from "@/components/auth/AuthLayout";

export default function Home() {
  return (
    <AuthLayout>
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Welcome to ABC
        </h2>

        <p className="text-sm text-slate-500">
          Sign in to your account or create a new one.
        </p>
      </div>

      <div className="mt-8 rounded-lg border border-slate-200 p-5 text-center text-sm text-slate-500">
        Authentication form will be implemented next.
      </div>
    </AuthLayout>
  );
}
