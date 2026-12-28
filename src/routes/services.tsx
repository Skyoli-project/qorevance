import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { EngagementTable } from "@/components/Blocks";
import { IconGrid, type IconGroup } from "@/components/HexIcon";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "IT Staffing Options & Technical Expertise | Corevance Global" },
      {
        name: "description",
        content:
          "Explore Corevance Global’s contract, contract-to-hire, direct hire, and managed staffing options across engineering, data, security, and IT delivery.",
      },
      { property: "og:title", content: "IT Staffing Options & Technical Expertise | Corevance Global" },
      {
        property: "og:description",
        content:
          "Explore Corevance Global’s contract, contract-to-hire, direct hire, and managed staffing options across engineering, data, security, and IT delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://corevanceglobal.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://corevanceglobal.com/services" }],
  }),
  component: Services,
});

const engagements = [
  {
    title: "Contract Staffing",
    body: "Add relevant experience for a defined assignment. Contract staffing gives your team support for a delivery milestone, a period of increased workload, or specialist work. We handle the employment arrangement while your team directs the work.",
  },
  {
    title: "Contract to Hire",
    body: "Begin with a contract period and consider a permanent role once both sides have worked together. It creates space to assess the responsibilities, working relationship, and longer-term fit before discussing conversion.",
  },
  {
    title: "Direct Hire",
    body: "Recruit someone to join your team as a permanent employee. Corevance Global supports sourcing, technical assessment, interviews, and offer discussions, with attention to the experience and responsibilities that will matter beyond the first few months.",
  },
  {
    title: "Managed Staffing",
    body: "Bring several staffing needs into one coordinated engagement. Support can cover sourcing, onboarding, check-ins, and reporting, helping your team keep track of hiring as a project or function takes shape.",
  },
];


const specialtyGroups: IconGroup[] = [
  {
    category: "Build and Ship",
    items: [
      { glyph: "software", label: "Software Development and Engineering", description: "Engineering roles across front end, back end, full stack, and mobile development. Relevant experience includes building products, integrating services, and maintaining established codebases across technologies such as React, Python, Java, and .NET." },
      { glyph: "cloud", label: "Cloud and DevOps", description: "Cloud engineering and DevOps experience across AWS, Azure, and Google Cloud. We discuss infrastructure as code, deployment pipelines, reliability, and operational ownership when defining what the role requires." },
      { glyph: "emerging", label: "Emerging Technology", description: "Specialized roles in IoT, blockchain, and immersive technologies require a close look at relevant project experience. The conversation starts with the application, the technical constraints, and what needs to move into production." },
    ],
  },
  {
    category: "Data and Security",
    items: [
      { glyph: "data", label: "Data Science and AI/ML", description: "Data engineering, analytics, and machine learning roles connect technical work to business use. We consider pipelines, data quality, model deployment, monitoring, and ongoing maintenance when discussing experience." },
      { glyph: "security", label: "Cybersecurity", description: "Security operations, engineering, and governance roles support different parts of a security program. Define the environment, risk priorities, and responsibilities so the search reflects the work the person will own." },
      { glyph: "erp", label: "ERP and Enterprise Applications", description: "Implementation, integration, and support experience across SAP, Oracle, Workday, and Salesforce. Functional knowledge and technical requirements are considered together, particularly where systems affect everyday business operations." },
    ],
  },
  {
    category: "Delivery and Operations",
    items: [
      { glyph: "infra", label: "IT Infrastructure and Networking", description: "Systems administration, networking, and reliability roles keep services available. Relevant experience includes troubleshooting, access management, infrastructure changes, and support across the environments your team operates." },
      { glyph: "qa", label: "Quality Assurance and Testing", description: "Manual, automated, and performance testing serve different needs. We discuss release processes, test coverage, and tools such as Selenium, Cypress, or Playwright to clarify the experience your quality team needs." },
      { glyph: "pm", label: "Project and Program Management", description: "Project managers, program leads, and Scrum Masters help teams coordinate delivery. The role may require managing dependencies, communicating with stakeholders, or balancing scope and capacity across several workstreams." },
      { glyph: "ba", label: "Business Analysis", description: "Business and systems analysts connect stakeholder needs with implementation. Experience in requirements, process mapping, and clear documentation helps teams make useful decisions before development begins." },
    ],
  },
];

function Services() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services"
        title="A staffing approach for every stage."
        intro="Some teams need specialist support for a project. Others are making a permanent hire or coordinating several roles. We help you choose an approach that reflects the work, the timeline, and how your team operates."
      />

      <section className="py-12 bg-background">
        <div className="container-page">
          <h2>Choose how to bring people on board.</h2>
          <EngagementTable
            rows={engagements.map((e) => ({ model: e.title, what: e.body }))}
          />
        </div>
      </section>

      <section className="py-12 bg-background border-t border-border">
        <div className="container-page">
          <h2>The experience behind the work.</h2>
          <IconGrid groups={specialtyGroups} />
        </div>
      </section>

      <section className="bg-fog text-foreground py-14">
        <div className="container-page grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-foreground">Let’s work through your hiring options.</h2>
            <p className="mt-3 text-foreground/80 max-w-2xl">
              Share the responsibilities, expected duration, and practical constraints. We can discuss which staffing arrangement makes sense before you commit to a search.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary">
              Talk to a Recruiter
            </Link>
            <Link to="/employers" className="btn-outline border-foreground text-foreground hover:bg-background hover:text-navy">
              Submit a Job
            </Link>
          </div>
        </div>
      </section>

    </SiteLayout>
  );
}
