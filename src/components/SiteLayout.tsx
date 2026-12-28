import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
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
    <section className="page-intro bg-background">
      <div className="container-page py-10 md:py-14 grid lg:grid-cols-[1.05fr_1fr] gap-6 lg:gap-12 items-center">
        <h1 className="max-w-3xl">{title}</h1>
        <div>
          {intro && <p className="text-lg text-muted-foreground max-w-2xl">{intro}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}

