import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#172344] p-4 sm:p-6">
      <div className="grid w-full max-w-275 overflow-hidden rounded-2xl bg-[#0c2347] shadow-2xl lg:min-h-155 lg:grid-cols-[3fr_2fr]">
        {/* Left: Healthcare Hero */}
        <section className="relative flex min-h-90 flex-col overflow-hidden p-8 text-white sm:p-10 lg:min-h-full">
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `
                linear-gradient(
                  90deg,
                  rgba(8, 25, 54, 0.35),
                  rgba(8, 25, 54, 0.05)
                ),
                url('/images/healthcare-hero.png')
              `,
            }}
          />

          {/* Branding */}
          <div className="relative z-10">
            <h1 className="text-2xl font-bold tracking-wide">ABC</h1>

            <div className="mt-3 h-1 w-10 rounded-full bg-violet-600" />
          </div>

          {/* Hero content */}
          <div className="relative z-10 mt-8 max-w-md">
            <h2
              className={`${font.className} text-3xl font-bold leading-tight sm:text-4xl`}
            >
              Build the future
              <br />
              of healthcare <span className="text-violet-400">with AI.</span>
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-200">
              Smart, accessible, and personalized 
              <br />
              healthcare for everyone.
            </p>
          </div>
        </section>

        {/* Right: Authentication Panel */}
        <section className="flex items-center justify-center bg-[#faf9ff] px-6 py-10 sm:px-8 lg:px-8">
          <div className="w-full max-w-105">{children}</div>
        </section>
      </div>
    </main>
  );
}
