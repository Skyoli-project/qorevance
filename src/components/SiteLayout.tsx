import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-fog border-b border-border">
      <div className="container-page py-12 md:py-16 max-w-4xl">

        {eyebrow && (
          <div className="text-xs font-semibold uppercase tracking-widest text-cyan-brand mb-3">
            {eyebrow}
          </div>
        )}
        <h1>{title}</h1>
        {intro && <p className="mt-5 text-lg text-muted-foreground">{intro}</p>}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
