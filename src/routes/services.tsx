import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";
import { EngagementTable } from "@/components/Blocks";
import { IconGrid, type IconGroup } from "@/components/HexIcon";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "IT Staffing Services: Contract, Contract to Hire, and Direct Hire | Qore Hire" },
      {
        name: "description",
        content:
          "Qore Hire's IT staffing services cover contract, contract to hire, direct hire, and managed staffing across software, data science and AI, cloud, and cybersecurity.",
      },
      { property: "og:title", content: "IT Staffing Services | Qore Hire" },
      {
        property: "og:description",
        content:
          "Contract, contract to hire, direct hire, and managed staffing across software, data, cloud, and cybersecurity.",
      },
      { property: "og:url", content: "https://qorehire.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/services" }],
  }),
  component: Services,
});

const engagements = [
  {
    title: "Contract Staffing",
    body: "A skilled technology professional for a defined period. We handle the employment side, you manage the work. Well suited to short term projects, seasonal workload spikes, and specialized work that does not need a permanent hire.",
  },
  {
    title: "Contract to Hire",
    body: "A candidate works with you on a contract basis first. If it is working after a set period, you convert them to a full time employee. A good fit for teams that want proof before committing long term.",
  },
  {
    title: "Direct Hire",
    body: "We run the search, screening, and negotiation, and deliver a candidate ready for a permanent offer. Best for roles where you need someone in for the long haul from day one.",
  },
  {
    title: "Managed Staffing",
    body: "For larger, multi role initiatives, we take on sourcing, onboarding, check ins, and reporting, as if we were part of your internal recruiting team. Made for teams scaling several roles or standing up a new function quickly.",
  },
];


const specialtyGroups: IconGroup[] = [
  {
    category: "Build and Ship",
    items: [
      { glyph: "software", label: "Software Development and Engineering", description: "We place full stack, front end, back end, and mobile engineers, from early stage startups building their first product to enterprise teams maintaining large platforms." },
      { glyph: "cloud", label: "Cloud and DevOps", description: "Our network includes AWS, Azure, and GCP certified engineers who design and run infrastructure at scale." },
      { glyph: "emerging", label: "Emerging Technology", description: "For blockchain, IoT, AR/VR, and other specialized work, we tap a smaller but active network of people working in these areas." },
    ],
  },
  {
    category: "Data and Security",
    items: [
      { glyph: "data", label: "Data Science and AI/ML", description: "We source data engineers and machine learning engineers who have taken a model past the prototype stage, into production, with monitoring and a retraining plan behind it." },
      { glyph: "security", label: "Cybersecurity", description: "We place SOC analysts, security engineers, and GRC specialists who can protect systems without slowing the business down." },
      { glyph: "erp", label: "ERP and Enterprise Applications", description: "We place implementation and support specialists across SAP, Oracle, Workday, and Salesforce." },
    ],
  },
  {
    category: "Delivery and Operations",
    items: [
      { glyph: "infra", label: "IT Infrastructure and Networking", description: "We staff systems administrators and network engineers who keep the basics of your technology stack running." },
      { glyph: "qa", label: "Quality Assurance and Testing", description: "From manual QA to automated and performance testing, we help you catch problems before your customers do." },
      { glyph: "pm", label: "Project and Program Management", description: "Our technical PMs and Scrum Masters bring structure to complicated initiatives without adding unnecessary process." },
      { glyph: "ba", label: "Business Analysis", description: "Our business analysts translate what the business needs into requirements engineers can actually build." },
    ],
  },
];

function Services() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Services"
        title="Staffing Services for Technical Teams"
        intro="We work with companies that need technical talent and cannot afford to get the hire wrong. Below are the ways we engage and the roles we fill most often."
      />

      <section className="py-12 bg-white">
        <div className="container-page">
          <h2>Engagement Models</h2>
          <EngagementTable
            rows={engagements.map((e) => ({ model: e.title, what: e.body }))}
          />
        </div>
      </section>

      <section className="py-12 bg-white border-t border-border">
        <div className="container-page">
          <h2>Technical Specialties</h2>
          <IconGrid groups={specialtyGroups} />
        </div>
      </section>

      <section className="bg-navy text-white py-14">
        <div className="container-page grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-white">Not sure which engagement fits?</h2>
            <p className="mt-3 text-white/80 max-w-2xl">
              Tell us about the role, the timeline, and what has not worked before. A staffing specialist will recommend the model that gets you a good hire fastest, and follow up within one business day.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn-primary bg-cyan-brand border-cyan-brand hover:bg-white hover:text-navy">
              Talk to a Specialist
            </Link>
            <Link to="/employers" className="btn-outline border-white text-white hover:bg-white hover:text-navy">
              Submit a Job
            </Link>
          </div>
        </div>
      </section>

    </SiteLayout>
  );
}
