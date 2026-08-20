import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import heroImage from "@/assets/plumber-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Westside Plumbing | 24/7 Plumbers in West London" },
      {
        name: "description",
        content:
          "Gas Safe registered plumbers covering Chiswick, Ealing, Hammersmith & Richmond. Emergency call-outs, boiler repairs and bathroom fitting, 24 hours a day.",
      },
      { property: "og:title", content: "Westside Plumbing | 24/7 Plumbers in West London" },
      {
        property: "og:description",
        content:
          "Fast, fixed-price plumbing and heating across West London. Gas Safe engineers, 30 minute average response.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  {
    initial: "B",
    title: "Boiler Repairs",
    body: "Emergency repairs and annual servicing for all major brands including Worcester Bosch and Vaillant.",
    points: ["Gas Safe Engineers", "Fixed Price Quotes"],
    price: "From £85",
  },
  {
    initial: "E",
    title: "Emergency Plumbing",
    body: "Burst pipes, severe leaks, and blocked drains addressed within the hour across West London.",
    points: ["24/7 Availability", "No Call Out Fees"],
    price: "From £95",
  },
  {
    initial: "K",
    title: "Bathroom Fitting",
    body: "High-end bathroom renovations, wet rooms, and plumbing installations for period properties.",
    points: ["Full Design Service", "5-Year Guarantee"],
    price: "Free survey",
  },
];

const pricing = [
  { job: "Boiler service & safety check", price: "£85" },
  { job: "Emergency call-out (first hour)", price: "£95" },
  { job: "Blocked drain jetting", price: "£120" },
  { job: "Tap or toilet replacement", price: "£70 + parts" },
  { job: "Landlord gas safety certificate (CP12)", price: "£75" },
  { job: "Full bathroom installation", price: "Quoted after free survey" },
];

const reviews = [
  {
    name: "Sarah M.",
    area: "Chiswick, W4",
    text: "Boiler died on a Sunday night with two young kids at home. An engineer was here in 35 minutes and had it running before midnight. Price was exactly what I was quoted on the phone.",
  },
  {
    name: "David O.",
    area: "Ealing, W5",
    text: "Used them for a full bathroom refit in a Victorian terrace. Tidy, punctual and genuinely knew how to work around old pipework. Best trade experience I've had in London.",
  },
  {
    name: "Priya K.",
    area: "Hammersmith, W6",
    text: "Leak under the kitchen floor that two other plumbers couldn't find. Located and fixed in one visit, no mess left behind. Honest people, will use again.",
  },
];


function Index() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (

    <div className="min-h-screen bg-background font-sans text-brand-navy">
      <div className="flex items-center justify-between bg-brand-navy px-6 py-2 text-sm font-medium text-background">
        <div className="flex gap-6">
          <span>West London&apos;s #1 Emergency Plumbers</span>
          <span className="hidden text-background/60 md:inline">
            Available 24/7 across W, SW, and TW postcodes
          </span>
        </div>
        <span className="text-brand-accent">Emergency: 020 7946 0123</span>
      </div>

      <nav className="flex items-center justify-between border-b border-border px-6 py-6 md:px-12">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-brand-blue font-bold text-background">
            W
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-brand-navy">
            WESTSIDE<span className="text-brand-blue">PLUMBING</span>
          </span>
        </div>
        <div className="hidden gap-8 font-medium text-brand-slate md:flex">
          <a href="#services" className="transition-colors hover:text-brand-blue">
            Services
          </a>
          <a href="#pricing" className="transition-colors hover:text-brand-blue">
            Pricing
          </a>
          <a href="#contact" className="transition-colors hover:text-brand-blue">
            Emergency
          </a>
          <a href="#reviews" className="transition-colors hover:text-brand-blue">
            Reviews
          </a>
        </div>
        <a
          href="#quote"
          className="rounded-full bg-brand-blue px-6 py-2.5 font-semibold text-background shadow-lg shadow-brand-blue/20 transition-all hover:bg-brand-navy"
        >
          Book Online
        </a>

      </nav>

      <section className="relative grid items-center gap-12 px-6 py-16 md:px-12 lg:grid-cols-2">
        <div className="max-w-xl">
          <div className="mb-6 inline-block rounded-md bg-brand-blue/10 px-3 py-1 text-sm font-bold text-brand-blue">
            GAS SAFE REGISTERED ENGINEERS
          </div>
          <h1 className="mb-6 font-display text-5xl leading-[1.1] font-bold md:text-6xl">
            Reliable Plumbing for <span className="text-brand-blue">West London</span> Homes
          </h1>
          <p className="mb-8 text-lg leading-relaxed text-brand-slate">
            From leaky taps in Chiswick to boiler installations in Kensington, we provide fast,
            professional, and transparent plumbing services 24 hours a day.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#quote"
              className="rounded-lg bg-brand-navy px-8 py-4 text-center text-lg font-bold text-background transition-all hover:bg-brand-blue"
            >
              Get a Quote
            </a>
            <a
              href="#services"
              className="rounded-lg border-2 border-brand-navy/10 px-8 py-4 text-center text-lg font-bold text-brand-navy transition-all hover:bg-muted"
            >
              View Services
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-2">
              <div className="h-10 w-10 rounded-full border-2 border-background bg-muted" />
              <div className="h-10 w-10 rounded-full border-2 border-background bg-border" />
              <div className="h-10 w-10 rounded-full border-2 border-background bg-brand-slate/40" />
            </div>
            <p className="text-sm font-medium text-brand-slate">
              <span className="font-bold text-brand-navy">4.9/5 stars</span> from 500+ local
              residents
            </p>
          </div>
        </div>
        <div className="relative">
          <img
            src={heroImage}
            alt="Gas Safe registered plumber servicing a boiler in a West London home"
            width={1024}
            height={768}
            className="aspect-[4/3] w-full rounded-2xl object-cover outline-1 -outline-offset-1 outline-brand-navy/5"
          />
          <div className="absolute -bottom-6 -left-6 max-w-[240px] rounded-xl border border-border bg-background p-6 shadow-xl">
            <p className="text-2xl font-bold text-brand-accent">30 Mins</p>
            <p className="text-sm font-semibold tracking-wider text-brand-navy uppercase">
              Average Response Time
            </p>
            <p className="mt-1 text-xs text-brand-slate">For all West London postcodes</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-12 opacity-50 grayscale transition-all hover:grayscale-0 md:gap-20">
          <div className="font-display text-xl font-bold">GAS SAFE</div>
          <div className="font-display text-xl font-bold">WHICH? TRUSTED</div>
          <div className="font-display text-xl font-bold">CHECKATRADE</div>
          <div className="font-display text-xl font-bold">CITY &amp; GUILDS</div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-display text-4xl font-bold">Our Expert Services</h2>
          <p className="text-brand-slate">Quality workmanship guaranteed on every single job.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border bg-background p-8 transition-all hover:border-brand-blue/30 hover:shadow-xl"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue transition-colors group-hover:bg-brand-blue group-hover:text-background">
                <div className="text-lg font-bold">{service.initial}</div>
              </div>
              <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
              <p className="mb-6 text-brand-slate">{service.body}</p>
              <ul className="mb-6 space-y-2 text-sm font-medium text-brand-navy">
                {service.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 italic">
                    ✓ {point}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-border pt-5">
                <span className="text-sm font-bold text-brand-navy">{service.price}</span>
                <a
                  href="#quote"
                  className="flex items-center gap-2 font-bold text-brand-blue transition-all group-hover:gap-3"
                >
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="border-y border-border bg-muted px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <h2 className="mb-4 font-display text-4xl font-bold">Transparent Fixed Pricing</h2>
            <p className="mb-6 text-brand-slate">
              No hidden charges, no surprise invoices. You are quoted before we start, and the price
              we agree is the price you pay.
            </p>
            <ul className="space-y-2 text-sm font-medium text-brand-navy">
              <li className="flex items-center gap-2 italic">✓ No call-out fee on booked jobs</li>
              <li className="flex items-center gap-2 italic">✓ Parts charged at trade + 10%</li>
              <li className="flex items-center gap-2 italic">✓ 12-month workmanship guarantee</li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-background">
            {pricing.map((row, index) => (
              <div
                key={row.job}
                className={`flex items-center justify-between gap-6 px-6 py-4 ${
                  index === 0 ? "" : "border-t border-border"
                }`}
              >
                <span className="text-brand-slate">{row.job}</span>
                <span className="shrink-0 font-display font-bold text-brand-navy">{row.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-7xl px-6 py-20 md:px-12">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-display text-4xl font-bold">What West London Says</h2>
          <p className="text-brand-slate">
            Rated <span className="font-bold text-brand-navy">4.9 out of 5</span> from 512 verified
            reviews on Checkatrade &amp; Google.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex h-full flex-col rounded-2xl border border-border bg-background p-8 transition-all hover:shadow-xl"
            >
              <div className="mb-4 text-brand-accent" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <blockquote className="mb-6 grow text-brand-slate">“{review.text}”</blockquote>
              <figcaption className="border-t border-border pt-4">
                <p className="font-bold text-brand-navy">{review.name}</p>
                <p className="text-sm text-brand-slate">{review.area}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section id="quote" className="border-t border-border bg-muted px-6 py-20 md:px-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="mb-4 font-display text-4xl font-bold">Request a Free Quote</h2>
            <p className="text-brand-slate">
              Send your details and an engineer will call you back within 30 minutes.
            </p>
          </div>
          {submitted ? (
            <div className="rounded-2xl border border-border bg-background p-10 text-center">
              <p className="mb-2 font-display text-2xl font-bold text-brand-navy">
                Thanks — request received
              </p>
              <p className="text-brand-slate">
                One of our West London engineers will call you back shortly. For emergencies call
                020 7946 0123.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid gap-6 rounded-2xl border border-border bg-background p-8 md:grid-cols-2 md:p-10"
            >
              <div className="space-y-2">
                <label
                  htmlFor="name"
                  className="text-xs font-bold tracking-wider text-brand-slate uppercase"
                >
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="John Smith"
                  className="h-12 w-full rounded-lg border border-border bg-background px-4 text-brand-navy outline-none focus:border-brand-blue"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="phone"
                  className="text-xs font-bold tracking-wider text-brand-slate uppercase"
                >
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="07700 900000"
                  className="h-12 w-full rounded-lg border border-border bg-background px-4 text-brand-navy outline-none focus:border-brand-blue"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="postcode"
                  className="text-xs font-bold tracking-wider text-brand-slate uppercase"
                >
                  Postcode
                </label>
                <input
                  id="postcode"
                  name="postcode"
                  required
                  placeholder="W4 5PY"
                  className="h-12 w-full rounded-lg border border-border bg-background px-4 text-brand-navy outline-none focus:border-brand-blue"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="job"
                  className="text-xs font-bold tracking-wider text-brand-slate uppercase"
                >
                  Type of job
                </label>
                <select
                  id="job"
                  name="job"
                  className="h-12 w-full rounded-lg border border-border bg-background px-4 text-brand-navy outline-none focus:border-brand-blue"
                >
                  <option>Boiler / heating issue</option>
                  <option>Emergency leak or burst pipe</option>
                  <option>Blocked drain</option>
                  <option>Bathroom installation</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label
                  htmlFor="details"
                  className="text-xs font-bold tracking-wider text-brand-slate uppercase"
                >
                  Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  placeholder="Brief description of the work required..."
                  className="w-full resize-none rounded-lg border border-border bg-background p-4 text-brand-navy outline-none focus:border-brand-blue"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-brand-navy px-8 py-4 text-lg font-bold text-background transition-all hover:bg-brand-blue md:col-span-2"
              >
                Send Request
              </button>
            </form>
          )}
        </div>
      </section>


      <section id="contact" className="px-6 pb-20 md:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-brand-navy p-12 text-center">
          <div className="relative z-10">
            <h2 className="mb-6 font-display text-3xl font-bold text-background md:text-5xl">
              Need a Plumber in West London Now?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-background/70">
              We have engineers currently active in Richmond, Ealing, and Hammersmith. Average
              arrival: 28 minutes.
            </p>
            <div className="flex flex-col justify-center gap-6 sm:flex-row">
              <a
                href="tel:02079460123"
                className="rounded-xl bg-brand-accent px-10 py-5 text-xl font-bold text-background transition-transform hover:scale-105"
              >
                Call 020 7946 0123
              </a>
              <a
                href="mailto:hello@westsideplumbing.co.uk"
                className="rounded-xl border border-background/20 bg-background/10 px-10 py-5 text-xl font-bold text-background backdrop-blur-md transition-all hover:bg-background/20"
              >
                Book Service Online
              </a>
            </div>
          </div>
          <div className="absolute top-0 right-0 -mt-20 -mr-20 h-64 w-64 rounded-full bg-brand-blue/10" />
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 h-48 w-48 rounded-full bg-brand-blue/5" />
        </div>
      </section>

      <footer className="border-t border-border bg-background px-6 py-12 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-12 md:flex-row">
          <div>
            <div className="mb-6 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded bg-brand-blue font-bold text-background">
                W
              </div>
              <span className="font-display text-xl font-bold tracking-tight">
                WESTSIDE<span className="text-brand-blue">PLUMBING</span>
              </span>
            </div>
            <p className="max-w-xs text-brand-slate">
              Your trusted local plumbing and heating experts serving the West London community for
              over 15 years.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12 md:grid-cols-3">
            <div>
              <h4 className="mb-4 font-bold">Locations</h4>
              <ul className="space-y-2 text-sm text-brand-slate">
                <li>Richmond &amp; Twickenham</li>
                <li>Ealing &amp; Acton</li>
                <li>Chiswick &amp; Hammersmith</li>
                <li>Kensington &amp; Chelsea</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-bold">Services</h4>
              <ul className="space-y-2 text-sm text-brand-slate">
                <li>Emergency Repairs</li>
                <li>Boiler Installation</li>
                <li>Drain Unblocking</li>
                <li>Gas Safety Checks</li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="mb-4 font-bold">Accreditations</h4>
              <div className="flex gap-4">
                <div className="h-12 w-12 rounded-lg bg-muted" />
                <div className="h-12 w-12 rounded-lg bg-muted" />
                <div className="h-12 w-12 rounded-lg bg-muted" />
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between border-t border-border pt-8 text-xs text-brand-slate md:flex-row">
          <p>© 2026 Westside Plumbing &amp; Heating Services Ltd. Registered in England.</p>
          <div className="mt-4 flex gap-6 md:mt-0">
            <a href="#contact">Privacy Policy</a>
            <a href="#contact">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
