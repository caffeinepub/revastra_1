export default function Hero() {
  const scrollToProducts = () => {
    document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden pt-16"
      aria-label="Hero section"
    >
      {/* Background image */}
      <img
        src="/assets/generated/hero-banner.dim_1400x700.jpg"
        alt="Sustainable Indian fashion"
        className="absolute inset-0 w-full h-full object-cover object-center"
        loading="eager"
      />

      {/* Warm gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

      {/* Subtle mandala SVG overlay for texture */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none">
        <svg
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] text-brand-marigold"
          viewBox="0 0 200 200"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle
            cx="100"
            cy="100"
            r="70"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <circle
            cx="100"
            cy="100"
            r="50"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          />
          <circle
            cx="100"
            cy="100"
            r="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
          />
          <circle cx="100" cy="100" r="10" fill="currentColor" opacity="0.5" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
            (angle) => (
              <g key={angle} transform={`rotate(${angle} 100 100)`}>
                <ellipse cx="100" cy="28" rx="4" ry="10" opacity="0.6" />
                <ellipse cx="100" cy="56" rx="3" ry="7" opacity="0.5" />
                <ellipse cx="100" cy="78" rx="2" ry="5" opacity="0.4" />
              </g>
            ),
          )}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-white/80 uppercase mb-5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
            <span>🇮🇳</span>
            Indian Fashion
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white mb-6">
            Wear the Change –{" "}
            <span className="text-brand-marigold">Sustainable Fashion</span> for
            Bharat
          </h1>

          <p className="text-base sm:text-lg text-white/85 mb-8 leading-relaxed">
            Crafted with love by Indian artisans. Pure, ethical, and proud of
            our roots.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              data-ocid="hero.primary_button"
              onClick={scrollToProducts}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand-saffron text-brand-brown font-bold text-sm rounded-full hover:bg-brand-marigold transition-all duration-200 hover:shadow-saffron hover:-translate-y-0.5 active:translate-y-0"
            >
              <KalashIcon className="w-4 h-4" />
              Shop Now
            </button>
            <button
              type="button"
              data-ocid="hero.secondary_button"
              onClick={scrollToAbout}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-2 border-white/60 text-white font-semibold text-sm rounded-full hover:bg-white/15 hover:border-white/80 transition-all duration-200"
            >
              Our Story
            </button>
          </div>

          {/* Trust signals */}
          <div className="flex items-center gap-5 mt-10 flex-wrap">
            {["100% Organic", "Artisan Made", "Zero Waste"].map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1.5 text-xs text-white/80 font-semibold"
              >
                <span className="w-2 h-2 rounded-full bg-brand-saffron inline-block" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function KalashIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17 8C8 10 5.9 16.17 3.82 21.7L5.71 22l1.04-2.23C8.58 19.91 10.87 19.5 14 17c3.5-2.7 4.5-7 3-9z" />
    </svg>
  );
}
