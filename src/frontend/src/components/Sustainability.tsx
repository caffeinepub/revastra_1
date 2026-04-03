import SectionDivider from "./SectionDivider";

const materials = [
  {
    title: "Organic Cotton",
    description:
      "Grown pesticide-free by Indian farmers in Maharashtra and Gujarat. 100% biodegradable, gentle on your skin, and respectful of the soil that feeds us.",
    icon: <CottonIcon />,
    facts: ["Pesticide-Free", "Indian Grown", "Biodegradable"],
  },
  {
    title: "Handloom Khadi",
    description:
      "Hand-spun by skilled artisans using traditional charkhas — Gandhi's symbol of self-reliance. Carbon-neutral production, zero electricity used in weaving.",
    icon: <KhadiIcon />,
    facts: ["Hand-Spun", "Carbon Neutral", "Heritage Craft"],
  },
];

const impactStats = [
  {
    icon: <DropletIcon />,
    value: "50 Lakh+",
    label: "Litres Water Saved",
  },
  {
    icon: <FamilyIcon />,
    value: "500+",
    label: "Artisan Families Supported",
  },
  {
    icon: <OrganicIcon />,
    value: "100%",
    label: "Organic Materials",
  },
  {
    icon: <RecycleSmIcon />,
    value: "Zero",
    label: "Chemical Waste",
  },
];

export default function Sustainability() {
  return (
    <>
      <SectionDivider />
      <section
        id="sustainability"
        className="py-20 lg:py-28 bg-brand-cream-dark"
        aria-label="Our sustainability commitment"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-green mb-3 block">
              Dharti ke liye
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-brown">
              Dharti ke liye, Apnon ke liye
            </h2>
            <p className="mt-4 text-brand-brown-mid max-w-xl mx-auto">
              For the Earth, For Our Own. Every stitch we weave, every fabric we
              choose — guided by respect for nature and love for our
              communities.
            </p>
          </div>

          {/* Materials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {materials.map((mat) => (
              <div
                key={mat.title}
                className="bg-white rounded-2xl p-8 shadow-xs border border-brand-beige flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                  {mat.icon}
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-brown mb-2">
                    {mat.title}
                  </h3>
                  <p className="text-brand-brown-mid text-sm leading-relaxed">
                    {mat.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {mat.facts.map((fact) => (
                    <span
                      key={fact}
                      className="text-xs font-semibold px-3 py-1 rounded-full bg-brand-saffron/10 text-brand-saffron border border-brand-saffron/25"
                    >
                      {fact}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Impact stats */}
          <div className="text-center mb-10">
            <h3 className="font-serif text-xl font-bold text-brand-brown">
              Hamara Prabhav – Our Impact
            </h3>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {impactStats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 text-center shadow-xs border border-brand-beige flex flex-col items-center gap-3 hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-brand-saffron/15 flex items-center justify-center text-brand-saffron">
                  {stat.icon}
                </div>
                <span className="font-serif text-2xl font-bold text-brand-saffron">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-brand-brown-mid text-center leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function DropletIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z" />
    </svg>
  );
}

function FamilyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}

function OrganicIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
    </svg>
  );
}

function RecycleSmIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <polyline points="1 4 1 10 7 10" />
      <polyline points="23 20 23 14 17 14" />
      <path d="M20.49 9A9 9 0 005.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 013.51 15" />
    </svg>
  );
}

function CottonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="3" />
      <circle cx="7" cy="11" r="2.5" />
      <circle cx="17" cy="11" r="2.5" />
      <path d="M12 11v10M9 14l3 2 3-2" />
    </svg>
  );
}

function KhadiIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v4M12 18v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M2 12h4M18 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </svg>
  );
}
