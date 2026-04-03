import SectionDivider from "./SectionDivider";

const values = [
  { label: "Khadi Heritage", icon: "🧵" },
  { label: "Artisan Made", icon: "🤝" },
  { label: "Zero Waste", icon: "♻️" },
  { label: "Affordability", icon: "💚" },
];

export default function About() {
  return (
    <>
      <SectionDivider />
      <section
        id="about"
        className="py-20 lg:py-28 bg-brand-cream-dark"
        aria-label="About Revastra"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text */}
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-green mb-3 block">
                Our Story
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-brown mb-6 leading-tight">
                Made in India, for India
              </h2>
              <div className="space-y-4 text-brand-brown-mid text-base leading-relaxed">
                <p>
                  Revastra is rooted in India's timeless craft heritage. We work
                  hand-in-hand with skilled artisan families across Gujarat,
                  Rajasthan, and West Bengal — keeping alive the ancient
                  traditions of khadi weaving, handloom, and block printing.
                </p>
                <p>
                  Every thread we use is sourced ethically. Our organic cotton
                  is pesticide-free, grown by Indian farmers. Our khadi is
                  hand-spun by rural weavers who earn fair wages and take pride
                  in their craft.
                </p>
                <p>
                  We believe fashion can be a force for change — supporting 500+
                  artisan families while leaving a lighter footprint on our
                  beautiful Dharti Mata. From fiber to finished garment, every
                  step is transparent, traceable, and with purpose.
                </p>
              </div>

              {/* Value pills */}
              <div className="flex flex-wrap gap-3 mt-8">
                {values.map((v) => (
                  <span
                    key={v.label}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-brand-beige text-sm font-semibold text-brand-brown shadow-xs hover:border-brand-saffron hover:bg-brand-saffron/5 transition-colors"
                  >
                    <span>{v.icon}</span>
                    {v.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full rounded-2xl bg-brand-saffron/20 -z-0" />
              <img
                src="/assets/generated/about-brand.dim_700x500.jpg"
                alt="Indian artisans weaving sustainable khadi fabric"
                className="relative z-10 w-full h-auto rounded-2xl object-cover shadow-card"
                loading="lazy"
              />
              {/* Decorative badge */}
              <div className="absolute -bottom-4 -left-4 z-20 bg-brand-saffron text-brand-brown px-5 py-3 rounded-2xl shadow-saffron">
                <div className="font-serif font-bold text-lg leading-none">
                  500+
                </div>
                <div className="text-xs font-semibold mt-0.5">
                  Artisan Families
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
