
const services = [
  {
    number: "01",
    tag: "STARTER / LAUNCH",
    name: "Launch",
    description:
      "Everything you need to establish a professional online presence.",
    price: "$199",
    localPrice: "650 TND",
    features: [
      "Professional responsive website",
      "Up to 5 pages",
      "Contact form & WhatsApp integration",
      "Basic SEO setup",
      "Deployment & launch",
    ],
    button: "Start Your Project",
    featured: false,
  },
  {
    number: "02",
    tag: "GROWTH / BUILD",
    name: "Build",
    description:
      "A complete web solution with the functionality your business needs.",
    price: "$449",
    localPrice: "1,400 TND",
    features: [
      "Custom frontend & backend",
      "Database & API integration",
      "Authentication & user management",
      "Dashboard and core features",
      "Deployment & launch",
    ],
    button: "Build Your Application",
    featured: true,
  },
  {
    number: "03",
    tag: "ADVANCED / CUSTOM",
    name: "Custom",
    description:
      "Have a bigger idea? Let's build a solution around your exact requirements.",
    price: "Let's Talk",
    localPrice: "Price depends on your project",
    features: [
      "Custom web applications",
      "Mobile application development",
      "Advanced backend & integrations",
      "Tailored features and workflows",
      "A solution built around your goals",
    ],
    button: "Discuss Your Idea",
    featured: false,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden border-y border-white/5 bg-[#0D0815] px-5 py-24 md:px-10"
    >
      {/* Subtle purple atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse at 15% 20%, rgba(27, 0, 121, 0.30), transparent 45%),
            radial-gradient(ellipse at 85% 75%, rgba(232, 11, 255, 0.08), transparent 40%)
          `,
        }}
      />

      {/* Pixel decorations */}
      <div className="pointer-events-none absolute left-[8%] top-20 h-3 w-3 bg-[#E80BFF]/30" />
      <div className="pointer-events-none absolute right-[12%] top-40 h-5 w-5 bg-[#1b0079]/70" />
      <div className="pointer-events-none absolute bottom-24 left-[18%] h-4 w-4 bg-[#E80BFF]/20" />
      <div className="pointer-events-none absolute bottom-32 right-[8%] h-2 w-2 bg-[#E80BFF]/40" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-16 text-center">
          <p className="mb-4 font-mono text-xs tracking-[0.3em] text-[#E80BFF]">
            {"// WHAT_I_CAN_BUILD_FOR_YOU"}
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Services<span className="text-[#E80BFF]">.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            From launching your first website to building complete
            web and mobile applications, let's turn your ideas into
            working solutions.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid items-stretch gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className={`group relative flex flex-col border p-6 transition-all duration-300
                ${
                  service.featured
                    ? "border-[#E80BFF]/80 bg-[#1b0079]/30 shadow-[6px_6px_0px_#E80BFF] hover:-translate-y-1"
                    : "border-white/15 bg-[#100b20]/90 shadow-[5px_5px_0px_#1b0079] hover:-translate-y-1 hover:border-[#E80BFF]/70 hover:shadow-[5px_5px_0px_#E80BFF]"
                }`}
            >
              {/* Pixel corner decorations */}
              <div className="absolute right-0 top-0 h-3 w-3 bg-[#E80BFF]" />
              <div className="absolute bottom-0 left-0 h-2 w-2 bg-[#1b0079]" />

              {service.featured && (
                <span className="absolute -top-3 left-6 border border-[#E80BFF] bg-[#E80BFF] px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-black">
                  MOST POPULAR
                </span>
              )}

              {/* Card header */}
              <div className="mb-7">
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-mono text-xs text-[#E80BFF]">
                    [{service.number}]
                  </span>

                  <span className="font-mono text-[9px] tracking-widest text-gray-500">
                    {service.tag}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {service.name}
                  <span className="text-[#E80BFF]">.</span>
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-gray-400">
                  {service.description}
                </p>
              </div>

              {/* Pricing */}
              <div className="mb-7 border-y border-dashed border-white/15 py-5">
                <p className="font-mono text-[10px] tracking-widest text-gray-500">
                  PROJECT INVESTMENT
                </p>

                <p className="mt-2 text-3xl font-bold text-white">
                  {service.price}
                </p>

                <p className="mt-2 font-mono text-xs text-[#E80BFF]">
                  {service.localPrice}
                </p>
              </div>

              {/* Features */}
              <div className="flex-1">
                <p className="mb-5 font-mono text-[10px] tracking-widest text-gray-500">
                  INCLUDED_FEATURES
                </p>

                <ul className="space-y-4">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-5 text-gray-300"
                    >
                      <span className="mt-1 text-[10px] text-[#E80BFF]">
                        ■
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <a
                href="#contact"
                className={`mt-10 flex items-center justify-center gap-3 border px-4 py-3 font-mono text-xs font-bold transition-all duration-200
                  ${
                    service.featured
                      ? "border-[#E80BFF] bg-[#E80BFF] text-black hover:bg-transparent hover:text-[#E80BFF]"
                      : "border-white/20 text-white hover:border-[#E80BFF] hover:bg-[#E80BFF] hover:text-black"
                  }`}
              >
                {service.button}
                <span aria-hidden="true">→</span>
              </a>

              <p className="mt-4 text-center font-mono text-[9px] text-gray-600">
                {"<"} LET'S MAKE IT HAPPEN {"/>"}
              </p>
            </article>
          ))}
        </div>

        {/* Pricing disclaimer */}
        <p className="mt-14 text-center font-mono text-[10px] leading-6 text-gray-500">
          PRICES ARE STARTING ESTIMATES FOR DEFINED PROJECT SCOPES.
          <br />
          FINAL QUOTES DEPEND ON FEATURES, COMPLEXITY AND REQUIREMENTS.
        </p>
      </div>
    </section>
  );
}
