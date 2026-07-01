import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Qore Hire" },
      { name: "description", content: "Qore Hire privacy policy placeholder." },
      { name: "robots", content: "noindex" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <SiteLayout>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="py-16 bg-white">
        <div className="container-page max-w-3xl">
          <div className="border-l-4 border-cyan-brand bg-fog p-6 md:p-8 rounded-r-lg">
            <p className="text-ink/90">
              This page is a placeholder. Replace this text with policy language reviewed by legal counsel before the site goes live. It should explain what data Qore Hire collects through this site, including resume uploads and contact form submissions, how that data is stored, and how someone can request it be deleted.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
