import SectionDivider from "./SectionDivider";

const testimonials = [
  {
    initials: "PS",
    name: "Priya Sharma",
    location: "Mumbai",
    quote:
      "Wearing Revastra is a matter of pride. Style and sustainability, both in one!",
    color: "bg-brand-saffron",
    textColor: "text-brand-brown",
  },
  {
    initials: "AM",
    name: "Arjun Mehta",
    location: "Delhi",
    quote:
      "The quality is outstanding. Khadi feel with modern design — absolutely perfect!",
    color: "bg-brand-green",
    textColor: "text-white",
  },
  {
    initials: "AR",
    name: "Ananya Reddy",
    location: "Bengaluru",
    quote:
      "Finally a brand that supports India's artisans. Thank you from the heart!",
    color: "bg-brand-brown",
    textColor: "text-white",
  },
];

const STARS = [0, 1, 2, 3, 4];

export default function Testimonials() {
  return (
    <>
      <SectionDivider />
      <section
        id="testimonials"
        className="py-20 lg:py-28 bg-background"
        aria-label="Customer testimonials"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-green mb-3 block">
              Our Customers
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-brown">
              What Our Customers Say
            </h2>
            <p className="mt-3 text-brand-brown-mid text-sm">
              Real reviews from across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <article
                key={t.name}
                data-ocid={`testimonials.item.${i + 1}`}
                className="bg-white rounded-2xl p-7 flex flex-col gap-4 border border-brand-beige shadow-xs hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-0.5" aria-label="5 stars">
                  {STARS.map((s) => (
                    <StarIcon key={s} />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-brand-brown-mid text-sm leading-relaxed flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-auto">
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${t.color} ${t.textColor}`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand-brown">
                      {t.name}
                    </p>
                    <p className="text-xs text-brand-green font-semibold flex items-center gap-1">
                      <span>📍</span> {t.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function StarIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className="w-4 h-4 text-brand-saffron"
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}
