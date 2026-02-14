const paperProducts = [
  {
    name: "Kraft Rolls",
    description:
      "High-strength kraft paper for packaging, wrapping, and industrial conversion lines.",
  },
  {
    name: "Corrugating Medium",
    description:
      "Engineered medium sheet for durable corrugated board with reliable flute performance.",
  },
  {
    name: "Duplex Board",
    description:
      "Smooth coated board for cartons, display packaging, and premium product labels.",
  },
  {
    name: "Food-Grade Wrapping Paper",
    description:
      "Safe, grease-resistant paper designed for food handling and takeaway packaging.",
  },
];

const cupSizes = [
  { size: "4 oz", use: "Espresso / sample cups", packs: "50, 100, 500" },
  { size: "8 oz", use: "Tea / regular coffee", packs: "50, 100, 1000" },
  { size: "12 oz", use: "Large coffee / soft drinks", packs: "50, 100, 1000" },
  { size: "16 oz", use: "Cold drinks / premium servings", packs: "50, 100, 500" },
];

const plateSizes = [
  { diameter: '6"', use: "Snacks / desserts", packs: "25, 50, 100" },
  { diameter: '8"', use: "Breakfast / light meals", packs: "25, 50, 200" },
  { diameter: '10"', use: "Main courses", packs: "25, 50, 200" },
  { diameter: '12"', use: "Buffet / catering", packs: "25, 50, 100" },
];

const highlights = [
  "ISO-aligned quality control and food-safe production workflow",
  "Custom branding and private-label packaging support",
  "Bulk manufacturing capacity for local and export markets",
  "Consistent lead times with dedicated logistics coordination",
];

export default function Home() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <p className="text-base font-bold tracking-wide text-slate-800">
            PrimePulp Factory
          </p>
          <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
            <a className="transition hover:text-slate-900" href="#products">
              Products
            </a>
            <a className="transition hover:text-slate-900" href="#sizes">
              Sizes
            </a>
            <a className="transition hover:text-slate-900" href="#about">
              About
            </a>
            <a className="transition hover:text-slate-900" href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:px-10">
            <div className="space-y-6">
              <p className="inline-flex rounded-full border border-white/30 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                Industrial Paper Manufacturing
              </p>
              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
                Reliable Paper Products for Food Service and Industry
              </h1>
              <p className="max-w-xl text-base text-slate-200 sm:text-lg">
                We manufacture industrial paper products plus paper cups and
                plates in multiple sizes for wholesalers, distributors,
                retailers, and catering suppliers.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-300"
                >
                  Request a Quote
                </a>
                <a
                  href="#products"
                  className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
                >
                  View Product Range
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">
                <p className="text-3xl font-bold">15,000+</p>
                <p className="text-sm text-slate-200">
                  Tons of annual paper converting capacity
                </p>
              </article>
              <article className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">
                <p className="text-3xl font-bold">25+</p>
                <p className="text-sm text-slate-200">
                  Cup and plate SKUs in active production
                </p>
              </article>
              <article className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">
                <p className="text-3xl font-bold">99.2%</p>
                <p className="text-sm text-slate-200">
                  On-time dispatch over the last year
                </p>
              </article>
              <article className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">
                <p className="text-3xl font-bold">24/6</p>
                <p className="text-sm text-slate-200">
                  Production cycle for steady wholesale output
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="products" className="mx-auto max-w-6xl px-6 py-16 md:px-10">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">
              Product Categories
            </h2>
            <p className="mt-3 max-w-3xl text-slate-600">
              From industrial paper materials to finished disposable food-service
              products, we build consistent quality at scale.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {paperProducts.map((product) => (
              <article
                key={product.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-semibold text-slate-900">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {product.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="sizes" className="bg-white py-16">
          <div className="mx-auto max-w-6xl space-y-10 px-6 md:px-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">
                Paper Cup and Plate Sizes
              </h2>
              <p className="mt-3 max-w-3xl text-slate-600">
                We supply standard and custom dimensions with flexible packaging
                quantities for food chains, events, and distribution networks.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 p-6">
                <h3 className="mb-4 text-xl font-semibold text-slate-900">
                  Paper Cups
                </h3>
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-100 text-slate-700">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Size</th>
                        <th className="px-4 py-3 font-semibold">Typical Use</th>
                        <th className="px-4 py-3 font-semibold">Pack Options</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cupSizes.map((cup) => (
                        <tr
                          key={cup.size}
                          className="border-t border-slate-200 text-slate-600"
                        >
                          <td className="px-4 py-3 font-medium text-slate-800">
                            {cup.size}
                          </td>
                          <td className="px-4 py-3">{cup.use}</td>
                          <td className="px-4 py-3">{cup.packs}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>

              <article className="rounded-2xl border border-slate-200 p-6">
                <h3 className="mb-4 text-xl font-semibold text-slate-900">
                  Paper Plates
                </h3>
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-100 text-slate-700">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Diameter</th>
                        <th className="px-4 py-3 font-semibold">Typical Use</th>
                        <th className="px-4 py-3 font-semibold">Pack Options</th>
                      </tr>
                    </thead>
                    <tbody>
                      {plateSizes.map((plate) => (
                        <tr
                          key={plate.diameter}
                          className="border-t border-slate-200 text-slate-600"
                        >
                          <td className="px-4 py-3 font-medium text-slate-800">
                            {plate.diameter}
                          </td>
                          <td className="px-4 py-3">{plate.use}</td>
                          <td className="px-4 py-3">{plate.packs}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-6 py-16 md:px-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <article>
              <h2 className="text-3xl font-bold text-slate-900">
                Why Buyers Choose PrimePulp
              </h2>
              <ul className="mt-6 space-y-4">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl bg-slate-900 p-7 text-slate-100">
              <h3 className="text-2xl font-semibold">Factory Process Snapshot</h3>
              <ol className="mt-5 space-y-4 text-sm leading-7 text-slate-200">
                <li>
                  <span className="font-semibold text-white">
                    1. Raw Material Intake:
                  </span>{" "}
                  Controlled inspection of pulp and food-safe coatings.
                </li>
                <li>
                  <span className="font-semibold text-white">
                    2. Converting & Forming:
                  </span>{" "}
                  High-speed lines for paper rolls, cups, and plates.
                </li>
                <li>
                  <span className="font-semibold text-white">
                    3. Quality Assurance:
                  </span>{" "}
                  Burst, leak, and shape integrity checks across batches.
                </li>
                <li>
                  <span className="font-semibold text-white">
                    4. Packaging & Dispatch:
                  </span>{" "}
                  Palletized shipments with traceable lot coding.
                </li>
              </ol>
            </article>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-slate-950 py-14 text-slate-100">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <h2 className="text-2xl font-bold">Let&apos;s Build Your Supply Plan</h2>
            <p className="mt-3 max-w-xl text-sm text-slate-300">
              Tell us your required sizes, branding, and monthly volume.
              We&apos;ll prepare a tailored production and delivery proposal.
            </p>
          </div>
          <div className="space-y-1 text-sm text-slate-200">
            <p>Email: sales@primepulpfactory.com</p>
            <p>Phone: +1 (555) 010-2244</p>
            <p>Mon-Sat: 8:00 AM - 7:00 PM</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
