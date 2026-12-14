import {
  ArrowRight,
  LayoutTemplate,
  Store,
  Zap,
  Target,
  Headphones,
  Boxes,
  Globe,
  FileSearch,
  ShoppingCart,
  Building2,
  TrendingUp,
  Rocket,
  Award,
  BarChart3,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { waLink } from "./WhatsAppButton";
import { ContactForm } from "./ContactForm";
import { site } from "@/lib/site";

const EMAIL = site.email;
const PHONE = site.phone;

const Shell = ({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <section id={id} className={className}>
    <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
  </section>
);

function SectionHead({
  eyebrow,
  title,
  aside,
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  aside?: string;
  dark?: boolean;
}) {
  return (
    <Reveal className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        <p className={`eyebrow ${dark ? "!text-lime" : ""}`}>{eyebrow}</p>
        <h2
          className={`mt-5 text-4xl leading-[1.02] sm:text-5xl lg:text-6xl ${dark ? "text-primary-foreground" : "text-foreground"}`}
        >
          {title}
        </h2>
      </div>
      {aside && (
        <p
          className={`max-w-md text-base leading-relaxed lg:justify-self-end ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}
        >
          {aside}
        </p>
      )}
    </Reveal>
  );
}

function Cta({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "lime" | "ghostDark";
  external?: boolean;
}) {
  const styles = {
    primary: "bg-primary text-primary-foreground hover:opacity-90",
    lime: "bg-lime text-primary hover:opacity-90",
    ghost: "text-foreground underline-offset-8 hover:underline",
    ghostDark:
      "border border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
  }[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium transition ${styles}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

export function Hero() {
  const bars = [28, 36, 34, 48, 55, 62, 74, 92];
  return (
    <Shell id="top" className="pt-14 pb-20 lg:pt-20 lg:pb-28">
      <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <p className="eyebrow">Independent Ecommerce Consultant</p>
          <h1 className="mt-6 text-[2.5rem] leading-[1] text-foreground sm:text-6xl lg:text-[4.4rem]">
            Ecommerce Consultant for <span className="text-gold">D2C &amp; Marketplace</span> Growth
          </h1>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Scaling online revenue through marketplace strategy, performance marketing &amp;
            customer experience.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Cta href="#contact">Book a Consultation</Cta>
            <Cta href="#impact" variant="ghost">
              See the Impact
            </Cta>
          </div>

          <p className="mt-9 flex items-start gap-2.5 border-y border-border py-3.5 text-sm leading-relaxed text-muted-foreground">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>
              Based in Ambernath · Working with businesses in Ambernath, Badlapur, Kalyan, Thane
              &amp; across India
            </span>
          </p>
        </Reveal>

        <Reveal delay={150} className="relative mx-auto w-full max-w-md">
          <div className="growth-panel relative aspect-[4/5] rotate-[-4deg] overflow-hidden bg-ink p-8 text-ink-foreground sm:p-10">
            <p className="eyebrow !text-lime">Growth, compounded</p>
            <p className="mt-6 font-display text-6xl font-semibold tracking-tight text-lime sm:text-7xl">
              +275%
            </p>
            <p className="mt-2 text-sm text-ink-foreground/70">Revenue Growth</p>
            <div className="absolute inset-x-8 bottom-8 h-1/2 sm:inset-x-10 sm:bottom-10">
              <div
                className="absolute inset-0 flex flex-col justify-between opacity-15"
                aria-hidden="true"
              >
                {[0, 1, 2, 3].map((line) => (
                  <span key={line} className="h-px w-full bg-lime" />
                ))}
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 400 180"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full overflow-visible text-lime"
              >
                <path
                  d="M0 158 C48 151 70 164 112 134 C156 102 179 122 220 91 C264 57 296 75 334 38 C354 20 378 25 400 9 L400 180 L0 180 Z"
                  className="fill-lime/8"
                />
                <path
                  d="M0 158 C48 151 70 164 112 134 C156 102 179 122 220 91 C264 57 296 75 334 38 C354 20 378 25 400 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="chart-line-draw"
                  pathLength="1"
                />
                <circle cx="400" cy="9" r="5" fill="currentColor" className="chart-end-dot" />
              </svg>
            </div>
            <div
              className="absolute inset-x-8 bottom-8 flex h-1/2 items-end gap-2 opacity-25 sm:inset-x-10 sm:bottom-10"
              aria-hidden="true"
            >
              {bars.map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%`, animationDelay: `${350 + i * 90}ms` }}
                  className={`chart-bar-rise flex-1 origin-bottom ${i === bars.length - 1 ? "bg-lime" : "bg-ink-foreground/25"}`}
                />
              ))}
            </div>
          </div>
          <span className="absolute -left-4 top-10 bg-background px-4 py-2 text-xs font-medium tracking-wide text-foreground shadow-soft sm:-left-10">
            Marketplace-first
          </span>
          <span className="absolute -right-2 bottom-16 bg-lime px-4 py-2 text-xs font-medium tracking-wide text-primary sm:-right-8">
            Built for the next stage
          </span>
        </Reveal>
      </div>
    </Shell>
  );
}

export function About() {
  return (
    <Shell id="about" className="bg-ink py-24 text-ink-foreground lg:py-32">
      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="eyebrow !text-lime">01 / About</p>
          <h2 className="mt-5 text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">
            Ecommerce Growth Strategy <span className="text-lime">Built Around Your Business</span>
          </h2>
        </Reveal>
        <Reveal
          delay={120}
          className="space-y-6 text-lg leading-relaxed text-ink-foreground/75 lg:pt-12"
        >
          <p>
            I'm a results-driven ecommerce and digital marketing leader with 11+ years of experience
            building and scaling D2C brands.
          </p>
          <p>
            I focus on the growth engine behind a brand — performance marketing, marketplace
            strategy, and inventory &amp; pricing decisions that turn traffic into revenue. From
            launching a D2C storefront to scaling it profitably, I bring the strategic and marketing
            pieces together to build sustainable, measurable growth.
          </p>
          <div className="pt-4">
            <Cta href="#contact" variant="lime">
              Let's talk about your next stage
            </Cta>
          </div>
        </Reveal>
      </div>
    </Shell>
  );
}

const services = [
  {
    icon: Store,
    t: "Marketplace Management",
    d: "Build stronger marketplace presence across Amazon, Flipkart, Ajio, Myntra and beyond.",
  },
  {
    icon: Target,
    t: "Performance Marketing & PPC",
    d: "Turn ad spend into profitable growth across Amazon Ads, PLA, Google and Meta.",
  },
  {
    icon: Globe,
    t: "D2C Ecommerce Strategy",
    d: "Shape a clearer go-to-market plan and a digital storefront built to convert.",
  },
  {
    icon: Headphones,
    t: "Ecommerce Operations",
    d: "Set up customer-first support systems, workflows and high-performing teams.",
  },
  {
    icon: Boxes,
    t: "Inventory & Pricing Strategy",
    d: "Balance availability, margin and velocity with sharper planning and pricing.",
  },
  {
    icon: FileSearch,
    t: "Catalog & Product Page Optimization",
    d: "Make every product page easier to find, understand and choose.",
  },
  {
    icon: Instagram,
    t: "Social Media Management",
    d: "Instagram and Facebook pages set up properly, with regular posts, Reels and replies planned for you, so customers see you are active and can trust you.",
  },
  {
    icon: LayoutTemplate,
    t: "Website Planning & Setup Guidance",
    d: "We plan what your website should show and sell, guide the setup and check it before launch. For local and home businesses, we help you get a simple website through our web partner.",
  },
];

export function Services() {
  return (
    <Shell id="services" className="py-24 lg:py-32">
      <SectionHead
        eyebrow="02 / What I do"
        title={<>Ecommerce Consulting Services</>}
        aside="Focused support for brands ready to turn scattered activity into a clear, profitable growth engine."
      />
      <div className="mt-16 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal
            key={s.t}
            delay={i * 50}
            className="group border-b border-r border-border p-8 transition-colors hover:bg-card"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <s.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
            </div>
            <h3 className="mt-14 text-xl leading-tight text-foreground">{s.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
          </Reveal>
        ))}
        <a
          href="#contact"
          className="group flex flex-col justify-between gap-6 border-b border-r border-border bg-primary p-8 text-primary-foreground sm:col-span-2 lg:col-span-4 lg:flex-row lg:items-center"
        >
          <span className="eyebrow !text-lime">Not sure where to start?</span>
          <span className="flex items-center gap-2 font-display text-xl">
            Let's find it together
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </Shell>
  );
}

const metrics = [
  { v: "275%", l: "Revenue growth scaled on a major marketplace portfolio" },
  { v: "₹35L → ₹2.5Cr", l: "D2C annual revenue scaled with a focused growth plan" },
  { v: "5X", l: "ROAS achieved across performance marketing campaigns" },
  { v: "-18% → 1%", l: "Profitability improved through pricing & marketing optimization" },
  { v: "40–55%", l: "Website traffic increased through paid + SEO campaigns" },
  { v: "25%", l: "Repeat purchase rate generated through CX & loyalty" },
  { v: "TOP 3", l: "Seller in category on a major marketplace" },
];

function MetricChart({ index }: { index: number }) {
  if (index % 3 === 1) {
    return (
      <div
        className="metric-chart absolute inset-x-6 bottom-5 flex h-20 items-end gap-1.5 opacity-20"
        aria-hidden="true"
      >
        {[28, 48, 42, 64, 76, 68, 94].map((height, barIndex) => (
          <span
            key={height + barIndex}
            style={{ height: `${height}%`, animationDelay: `${barIndex * 80}ms` }}
            className="chart-bar-rise flex-1 origin-bottom bg-gold"
          />
        ))}
      </div>
    );
  }

  if (index % 3 === 2) {
    return (
      <div
        className="metric-chart absolute inset-x-5 bottom-5 grid h-20 grid-cols-10 gap-2 opacity-20"
        aria-hidden="true"
      >
        {Array.from({ length: 40 }, (_, dotIndex) => (
          <span
            key={dotIndex}
            style={{ animationDelay: `${dotIndex * 22}ms` }}
            className={`chart-dot aspect-square self-end rounded-full ${dotIndex > 24 - (dotIndex % 10) ? "bg-gold" : "bg-muted-foreground"}`}
          />
        ))}
      </div>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 100"
      preserveAspectRatio="none"
      className="metric-chart absolute inset-x-5 bottom-4 h-24 w-[calc(100%-2.5rem)] text-gold opacity-25"
    >
      <path
        d="M0 88 L46 77 L82 82 L123 59 L160 65 L203 35 L244 43 L284 17 L320 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="chart-line-draw"
        pathLength="1"
      />
      <path
        d="M0 88 L46 77 L82 82 L123 59 L160 65 L203 35 L244 43 L284 17 L320 7 L320 100 L0 100 Z"
        className="fill-gold/15"
      />
    </svg>
  );
}

export function Impact() {
  return (
    <Shell id="impact" className="border-t border-border py-24 lg:py-32">
      <SectionHead
        eyebrow="03 / The impact"
        title="Ecommerce Growth Results"
        aside="Outcomes from turning strategy into action — and action into a stronger business."
      />
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m, i) => (
          <Reveal
            key={m.l}
            delay={i * 50}
            className={`group relative flex min-h-52 overflow-hidden p-8 transition-colors duration-500 ${
              i === 0 ? "bg-ink text-ink-foreground sm:col-span-2 lg:row-span-2" : "bg-background"
            }`}
          >
            <MetricChart index={i} />
            {/* gradient overlay so description text is readable over decorative charts */}
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-2/3 ${
                i === 0
                  ? "bg-gradient-to-t from-ink via-ink/90 to-transparent"
                  : "bg-gradient-to-t from-background via-background/90 to-transparent"
              }`}
              aria-hidden="true"
            />
            <div className="relative z-10 flex min-h-full flex-1 flex-col justify-between">
              <p
                className={`font-display font-semibold tracking-tight ${
                  i === 0
                    ? "text-7xl text-lime lg:text-8xl"
                    : "text-3xl text-foreground lg:text-4xl"
                }`}
              >
                {m.v}
              </p>
              <p
                className={`mt-6 text-sm font-medium leading-snug ${
                  i === 0 ? "text-ink-foreground/85" : "text-foreground/75"
                }`}
              >
                {m.l}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Shell>
  );
}

const audiences = [
  {
    icon: ShoppingCart,
    t: "D2C Brands",
    d: "Scale your own storefront with focused marketing, conversion and retention work.",
  },
  {
    icon: Store,
    t: "Amazon & Marketplace Sellers",
    d: "Improve visibility, conversion and profitability across Amazon, Flipkart and more.",
  },
  {
    icon: Building2,
    t: "Small & Medium Businesses",
    d: "Get practical, hands-on ecommerce help without building a full in-house team.",
  },
  {
    icon: TrendingUp,
    t: "Growing Ecommerce Brands",
    d: "Turn early traction into consistent, compounding growth across channels.",
  },
  {
    icon: Rocket,
    t: "Businesses Launching Online",
    d: "Launch on the right platforms with a clear plan from day one.",
  },
];

export function Audience() {
  return (
    <Shell id="audience" className="border-t border-border py-24 lg:py-32">
      <SectionHead
        eyebrow="04 / Who I help"
        title="Ecommerce Consulting for D2C & Online Brands"
        aside="Whether you sell on marketplaces or your own storefront, the goal is the same: profitable, sustainable growth."
      />
      <div className="mt-16 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
        {audiences.map((a, i) => (
          <Reveal
            key={a.t}
            delay={i * 50}
            className="border-b border-r border-border p-8 transition-colors hover:bg-card"
          >
            <a.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
            <h3 className="mt-10 text-xl leading-tight text-foreground">{a.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.d}</p>
          </Reveal>
        ))}
        <a
          href="#contact"
          className="group flex flex-col justify-between border-b border-r border-border bg-primary p-8 text-primary-foreground sm:col-span-2"
        >
          <span className="eyebrow !text-lime">Not sure where you fit?</span>
          <span className="mt-14 flex items-center gap-2 font-display text-xl">
            Let's talk anyway
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </span>
        </a>
        <Reveal className="border-b border-r border-border bg-card p-8 sm:col-span-2 lg:col-span-4 lg:p-10">
          <div className="grid gap-6 lg:grid-cols-[1.7fr_auto] lg:items-center lg:gap-10">
            <div>
              <p className="eyebrow flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.5} aria-hidden="true" />
                Local &amp; home businesses
              </p>
              <h3 className="mt-4 text-2xl leading-tight text-foreground">
                Local Shops, Salons &amp; Home Businesses
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Home food and tiffin, parlours, tutors, gyms, clinics and local shops in Ambernath,
                Badlapur and Kalyan. We help you get a simple website, a proper Instagram and
                Facebook page, and more enquiries.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <Cta href="/home-business">See how it works</Cta>
            </div>
          </div>
        </Reveal>
      </div>
    </Shell>
  );
}

const tools = [
  "Customer Support Management",
  "Marketplace Management",
  "Amazon Ads",
  "Flipkart PLA",
  "Performance Marketing",
  "PPC Campaigns",
  "Inventory Planning",
  "Pricing Strategy",
  "Vendor Management",
  "Catalog Optimization",
  "SEO / SEM",
  "P&L Management",
  "Data Analysis",
  "GTM Strategy",
];

export function Toolkit() {
  return (
    <Shell className="border-t border-border py-24 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="eyebrow">05 / Toolkit</p>
          <h2 className="mt-5 text-4xl leading-[1.05] text-foreground sm:text-5xl">
            The capabilities behind the work.
          </h2>
        </Reveal>
        <Reveal delay={120} className="flex flex-wrap content-start gap-2.5">
          {tools.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              {t}
            </span>
          ))}
        </Reveal>
      </div>
    </Shell>
  );
}

export function WhyEcomalyst() {
  const reasons = [
    {
      icon: Award,
      t: "11+ Years of Ecommerce Experience",
      d: "Hands-on experience building and scaling D2C brands and marketplace businesses.",
    },
    {
      icon: Store,
      t: "Marketplace & D2C Expertise",
      d: "Deep working knowledge across Amazon, Flipkart, Ajio, Myntra and D2C storefronts.",
    },
    {
      icon: BarChart3,
      t: "Data-Driven Decision Making",
      d: "Pricing, inventory, ads and catalog decisions backed by numbers, not guesswork.",
    },
    {
      icon: Target,
      t: "Performance Marketing Knowledge",
      d: "Ad spend managed for profitable growth — across Amazon Ads, Google, Meta and PLA.",
    },
    {
      icon: Headphones,
      t: "Ecommerce Operations Expertise",
      d: "Support systems, workflows and teams that keep customers coming back.",
    },
  ];

  return (
    <Shell className="border-t border-border py-24 lg:py-32">
      <SectionHead
        eyebrow="06 / Why Ecomalyst"
        title="Why Choose Ecomalyst"
        aside="One consultant across strategy, marketing and operations — with the track record to back it up."
      />
      <div className="mt-16 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <Reveal
            key={r.t}
            delay={i * 50}
            className="bg-background p-8 transition-colors hover:bg-card"
          >
            <r.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
            <h3 className="mt-10 text-xl leading-tight text-foreground">{r.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.d}</p>
          </Reveal>
        ))}
        <a
          href="#contact"
          className="group flex flex-col justify-between bg-primary p-8 text-primary-foreground"
        >
          <span className="eyebrow !text-lime">Ready when you are</span>
          <span className="mt-14 flex items-center gap-2 font-display text-xl">
            Book a Consultation
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </Shell>
  );
}

export function FinalCta() {
  return (
    <Shell className="bg-ink py-24 text-ink-foreground lg:py-36">
      <Reveal className="max-w-4xl">
        <h2 className="text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">
          Ready to Grow Your <span className="text-lime">Ecommerce Business?</span>
        </h2>
        <p className="mt-8 max-w-xl text-lg text-ink-foreground/70">
          Let's identify where your marketplace, D2C, marketing or operations can perform better.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Cta href="#contact" variant="lime">
            Book a Consultation
          </Cta>
          <Cta href={waLink} variant="ghostDark" external>
            WhatsApp
          </Cta>
        </div>
      </Reveal>
    </Shell>
  );
}

export function Contact() {
  const items = [
    { icon: Mail, l: "Email", v: EMAIL, h: `mailto:${EMAIL}` },
    { icon: Phone, l: "Phone", v: PHONE, h: `tel:+${site.phoneDigits}` },
    { icon: Instagram, l: "Instagram", v: "@shahin_ecomalyst", h: site.instagram },
    { icon: Facebook, l: "Facebook", v: "Ecomalyst", h: site.facebook },
    { icon: MapPin, l: "Location", v: "Ambernath, Maharashtra" },
  ];
  return (
    <Shell id="contact" className="py-24 lg:py-32">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <h2 className="text-4xl leading-[1.02] text-foreground sm:text-5xl lg:text-6xl">
            Have a growth question?
          </h2>
          <p className="mt-4 font-display text-2xl text-gold">Let's make it clearer.</p>
          <p className="mt-6 max-w-sm text-muted-foreground">
            Tell me where you are today and what you're aiming for next.
          </p>
          <ul className="mt-12 border-t border-border">
            {items.map((i) => (
              <li key={i.l} className="flex items-center gap-4 border-b border-border py-4">
                <i.icon className="h-4 w-4 text-gold" strokeWidth={1.5} />
                <span className="eyebrow w-24">{i.l}</span>
                {i.h ? (
                  <a
                    href={i.h}
                    target={i.h.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="text-sm text-foreground hover:text-gold"
                  >
                    {i.v}
                  </a>
                ) : (
                  <span className="text-sm text-foreground">{i.v}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </Shell>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <img
              src="/logo.jpg"
              alt={site.brandName}
              className="h-7 w-7 rounded-md object-contain shadow-xs"
            />
            <p className="font-display text-xl font-semibold text-foreground">{site.brandName}</p>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            Ecommerce Consultant &amp; Growth Specialist
          </p>
          <p className="mt-4 text-xs tracking-wide text-muted-foreground">
            Marketplace • D2C • Ecommerce Growth
          </p>
          <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
            <MapPin
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Ambernath, Maharashtra · Serving Ambernath, Badlapur, Kalyan &amp; Thane</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm text-foreground">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-gold"
          >
            <Instagram className="h-4 w-4" />
            <span>Instagram</span>
          </a>
          <a
            href={site.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-gold"
          >
            <Facebook className="h-4 w-4" />
            <span>Facebook</span>
          </a>
          <a href={`mailto:${EMAIL}`} className="hover:text-gold">
            Email
          </a>
          <a href={`tel:+${site.phoneDigits}`} className="hover:text-gold">
            Phone
          </a>
          <a href="/privacy-policy" className="hover:text-gold">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
