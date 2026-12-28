import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { HexIcon, Glyph, type GlyphKey } from "@/components/HexIcon";
import heroTeam from "@/assets/hero-team.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Corevance Global | IT Recruiting for Teams and Careers" },
      { name: "description", content: "Move your team or career forward with Corevance Global. IT recruiting and contract, contract-to-hire, direct hire, and managed staffing in the United States." },
      { property: "og:title", content: "Corevance Global | IT Recruiting for Teams and Careers" },
      { property: "og:description", content: "People-focused IT recruiting. Find the experience your team needs or explore your next technology role." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://corevanceglobal.com/" },
      { property: "og:image", content: "https://corevanceglobal.com/og-image.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://corevanceglobal.com/og-image.png" },
    ],
    links: [{ rel: "canonical", href: "https://corevanceglobal.com/" }],
  }),
  component: Home,
});

const services = [
  { title: "Contract Staffing", body: "Bring in the experience a project needs, for the time it needs it. A practical option for delivery deadlines, specialist work, and added capacity." },
  { title: "Contract to Hire", body: "Get to know how someone works with your team before making a permanent commitment. Start with a contract and discuss the next step together." },
  { title: "Direct Hire", body: "Recruit for a lasting role on your team. We support the search, candidate assessment, interviews, and offer so you can focus on the hiring decision." },
  { title: "Managed Staffing", body: "Coordinate hiring across several roles with support for sourcing, onboarding, and ongoing staffing needs. Keep the work connected as your team takes shape." },
];
const practices: Array<{ glyph: GlyphKey; title: string; body: string; detail: string }> = [
  { glyph: "software", title: "Engineering & platforms", body: "The people who build, ship, and maintain your software. From customer-facing products to the infrastructure behind them.", detail: "Software development · Cloud & DevOps · Enterprise applications" },
  { glyph: "data", title: "Data & security", body: "Experience that connects data to useful decisions and keeps systems protected. Technical depth matters as much as familiarity with the tools.", detail: "Data engineering · AI & machine learning · Cybersecurity" },
  { glyph: "pm", title: "Delivery & operations", body: "The coordination, testing, and technical support that turn plans into working systems and keep those systems dependable.", detail: "Quality assurance · Infrastructure · Project management · Business analysis" },
];
function Home() {
  return (
    <SiteLayout>
      <section className="bg-background">
        <div className="container-page py-8 md:py-10 grid gap-8 md:grid-cols-2 md:items-center lg:gap-12">
          <div className="min-w-0 max-w-xl">
            <h1 className="text-[clamp(2rem,3.4vw,3rem)] leading-[1.12]">The right people.<br /><span className="text-primary">The next chapter.</span></h1>
            <p className="mt-5 text-lg text-muted-foreground">A new hire changes a team. A new role changes a career. Corevance Global connects technology professionals and employers around the work, the expectations, and what comes next.</p>
            <div className="mt-6 flex flex-wrap gap-3"><Link to="/employers" className="btn-primary">Build Your Team <span aria-hidden="true">↗</span></Link><Link to="/job-seekers" className="btn-outline">Plan Your Next Move</Link></div>
          </div>
          <div className="relative min-w-0 aspect-[4/3] overflow-hidden rounded-sm">
            <img src={heroTeam} alt="Technology professionals working together around a laptop" width={1280} height={1600} fetchPriority="high" className="w-full h-full object-cover object-[center_42%]" />
          </div>
        </div>
      </section>

      <section className="py-10 md:py-12 bg-background">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <div className="audience-panel"><h2 className="text-2xl">For the team you’re building.</h2><p className="mt-3 text-muted-foreground">Start with the work that needs doing. We help you define the experience, responsibilities, and working arrangement that will make the hire useful to your team.</p><Link to="/employers" className="mt-5 inline-flex gap-3 font-semibold">Explore employer support <span aria-hidden="true">→</span></Link></div>
          <div className="audience-panel bg-accent"><h2 className="text-2xl">For the career you’re shaping.</h2><p className="mt-3 text-muted-foreground">Your next role should make sense for your experience and your life. Talk through the kind of work, team, and environment you want before deciding where to go next.</p><Link to="/job-seekers" className="mt-5 inline-flex gap-3 font-semibold">Explore career support <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>

      <section className="py-12 bg-fog">
        <div className="container-page grid gap-9 lg:grid-cols-[.8fr_1.5fr]">
          <div><h2>Hiring that fits<br />the work ahead.</h2><p className="mt-4 text-muted-foreground">A project, a permanent position, or several hires at once: the way you engage talent should reflect the need.</p><Link to="/services" className="mt-6 inline-flex gap-3 font-semibold">Compare staffing options <span aria-hidden="true">→</span></Link></div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">{services.map(s => <div key={s.title}><h3>{s.title}</h3><p className="mt-3 text-muted-foreground">{s.body}</p></div>)}</div>
        </div>
      </section>

      <section className="py-12 md:py-14 bg-background">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance">Technology is the common ground.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">We focus on IT recruiting, with conversations grounded in the systems you use and the problems you need someone to solve.</p>
            <Link to="/services" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold">See our technical focus <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="mt-8 grid gap-x-6 gap-y-8 md:grid-cols-3 lg:gap-x-12">
            {practices.map(p => (
              <div key={p.title} className="mx-auto flex w-full max-w-sm flex-col items-center text-center">
                <HexIcon><Glyph name={p.glyph} /></HexIcon>
                <h3 className="mt-4 flex items-center justify-center text-balance md:min-h-12 lg:min-h-0">{p.title}</h3>
                <p className="mt-3 flex-1 text-muted-foreground">{p.body}</p>
                <p className="mt-4 text-sm font-medium leading-relaxed text-primary">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container-page grid gap-9 lg:grid-cols-2 lg:items-center">
          <div><h2>A good match starts<br />with a better conversation.</h2><p className="mt-4 text-lg text-muted-foreground">A job title can only tell you so much. We look at the day-to-day responsibilities, the team around the role, and the experience someone will need to contribute.</p><p className="mt-4 text-muted-foreground">For employers, that means discussing priorities before searching. For candidates, it means making room for questions about pay, location, and the work itself. Both sides need enough context to make a considered decision.</p><Link to="/about" className="mt-5 inline-flex gap-3 font-semibold">Get to know Corevance Global <span aria-hidden="true">→</span></Link></div>
          <figure className="aspect-[16/10] overflow-hidden"><img src="https://images.unsplash.com/photo-1774600134168-b9ebd714e4e1?auto=format&fit=crop&w=1200&q=80" alt="Colleagues discussing work in a conference room" loading="lazy" decoding="async" className="w-full h-full object-cover" /></figure>
        </div>
      </section>

      <section className="py-12 bg-fog"><div className="container-page"><h2>From conversation to a considered decision.</h2><div className="mt-8 grid gap-8 md:grid-cols-3">{[
        { title: "Understand the need", body: "Talk through the responsibilities, relevant experience, and practical details. Agree on what matters before moving into a search." },
        { title: "Explore the fit", body: "Review technical experience and discuss how it connects to the role. Give employers and candidates the context they need for useful interviews." },
        { title: "Make the next step clear", body: "Bring together interview feedback, expectations, and offer details. Keep the conversation focused on an informed decision." },
      ].map(s => <div key={s.title}><h3>{s.title}</h3><p className="mt-3 text-muted-foreground">{s.body}</p></div>)}</div></div></section>

      <section className="py-12 bg-background"><div className="container-page text-center"><h2>What are you working toward?</h2><p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">Tell us about the person your team needs or the work you want to do next. That is where we begin.</p><div className="mt-6 flex flex-wrap gap-3 justify-center"><Link to="/contact" className="btn-primary">Start a Conversation</Link><Link to="/job-seekers" className="btn-outline">Introduce Yourself</Link></div></div></section>
    </SiteLayout>
  );
}
