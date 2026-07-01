import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/industries")({
  head: () => ({
    meta: [
      { title: "Industries We Serve | IT Staffing for Every Sector | Qore Hire" },
      {
        name: "description",
        content:
          "Qore Hire places technology talent across financial services, healthcare, retail, manufacturing, insurance, telecom, energy, and the public sector.",
      },
      { property: "og:title", content: "Industries We Serve | Qore Hire" },
      { property: "og:description", content: "Technology staffing across financial services, healthcare, retail, manufacturing, insurance, telecom, energy, and public sector." },
      { property: "og:url", content: "https://qorehire.com/industries" },
    ],
    links: [{ rel: "canonical", href: "https://qorehire.com/industries" }],
  }),
  component: Industries,
});

const industries = [
  {
    name: "Financial Services and FinTech",
    body: "Core banking modernization, payments, trading platforms, and regulatory reporting. We staff engineers and analysts who have shipped in production financial environments and understand the audit trail behind every line of code.",
    roles: "Java and .NET engineers, quantitative developers, risk analysts, cloud engineers with FedRAMP or SOC 2 background",
  },
  {
    name: "Healthcare and Life Sciences",
    body: "EHR integrations, HL7 and FHIR interfaces, clinical data warehouses, and HIPAA-scoped applications. Our recruiters know the difference between an Epic analyst and a Cerner analyst, and screen for it before you ever see a resume.",
    roles: "Epic and Cerner analysts, HL7/FHIR integration engineers, clinical data engineers, HIPAA security specialists",
  },
  {
    name: "Retail and E-Commerce",
    body: "Storefront replatforms, omnichannel commerce, order management, and personalization. We source engineers who understand seasonal peak, not just the tech stack.",
    roles: "Shopify Plus and Salesforce Commerce engineers, MACH architects, search and personalization engineers, site reliability engineers",
  },
  {
    name: "Manufacturing and Supply Chain",
    body: "ERP rollouts, MES integrations, warehouse automation, and industrial IoT. We work with recruiters who understand shop-floor systems, not just cloud-native ones.",
    roles: "SAP S/4HANA consultants, Oracle Cloud implementers, MES engineers, IIoT and OT security specialists",
  },
  {
    name: "Insurance",
    body: "Policy admin modernization, claims automation, actuarial data, and Guidewire ecosystems. Our team places engineers who have carried real project weight at carriers and brokers.",
    roles: "Guidewire developers and configurators, actuarial data engineers, claims automation architects, RPA developers",
  },
  {
    name: "Telecom and Media",
    body: "OSS/BSS transformations, 5G edge platforms, streaming infrastructure, and content workflows. We source engineers who understand carrier-grade uptime.",
    roles: "OSS/BSS engineers, video and streaming platform engineers, network automation engineers, edge computing specialists",
  },
  {
    name: "Energy and Utilities",
    body: "Grid modernization, SCADA modernization, field service platforms, and renewable asset monitoring. We staff teams that ship in regulated OT environments.",
    roles: "SCADA engineers, GIS developers, industrial control system security engineers, cloud data engineers",
  },
  {
    name: "Public Sector",
    body: "Modernizing legacy state and federal systems, digital citizen services, and cybersecurity for controlled environments. Cleared and clearable talent available for eligible programs.",
    roles: "Cleared software engineers, DevSecOps engineers, digital services designers, mainframe modernization consultants",
  },
];

function Industries() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Industries"
        title="Deep bench across the industries that run on technology."
        intro="Great technology recruiting is industry-specific. A payments engineer is not a claims engineer is not a SCADA engineer. Our recruiters specialize by industry, so the shortlist you get is built by someone who already speaks your language."
      />

      <section className="py-20 bg-white">
        <div className="container-page space-y-16">
          {industries.map((ind, i) => (
            <article
              key={ind.name}
              className={`grid lg:grid-cols-12 gap-8 items-start pb-16 ${i < industries.length - 1 ? "border-b border-border" : ""}`}
            >
              <div className="lg:col-span-4">
                <div className="text-6xl font-display text-cyan-brand/30" style={{ fontFamily: "var(--font-display)" }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h2 className="mt-2">{ind.name}</h2>
              </div>
              <div className="lg:col-span-8 space-y-4">
                <p className="text-lg text-ink/85">{ind.body}</p>
                <div className="pt-4 border-t border-border">
                  <div className="eyebrow mb-2">Roles we place most</div>
                  <p className="text-muted-foreground">{ind.roles}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white py-16">
        <div className="container-page grid md:grid-cols-2 gap-10 items-center">
          <h2 className="text-white">Do not see your industry? We probably still cover it.</h2>
          <div>
            <p className="text-white/85 text-lg">
              Technology hiring cuts across every sector. If you have an opening, we would rather have a straight conversation about fit than turn you away at the door.
            </p>
            <div className="mt-6">
              <Link to="/contact" className="btn-primary bg-cyan-brand border-cyan-brand hover:bg-white hover:text-navy">
                Talk to a Specialist
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
