import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Camera, Globe, Instagram, MapPin, MessageCircle, Target } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Contact, Footer } from "@/components/site/sections";
import { FloatingWhatsApp, waLink } from "@/components/site/WhatsAppButton";
import { Reveal } from "@/components/site/Reveal";
import { site } from "@/lib/site";

const title = "Website, Instagram & Google for Local Businesses | Ecomalyst";
const description =
  "Simple website, proper Instagram and Facebook pages, Google Business profile and more enquiries for local shops, salons and home businesses in Ambernath, Badlapur, Kalyan and Thane.";
const url = `${site.siteUrl}home-business`;

export const Route = createFileRoute("/home-business")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: HomeBusiness,
});

const deliverables = [
  {
    icon: Globe,
    t: "A simple website",
    d: "One clear page that shows what you sell, your prices or menu, and how to reach you. It loads fast on a phone.",
  },
  {
    icon: Instagram,
    t: "Instagram & Facebook pages",
    d: "Pages set up properly, with a clear bio, regular posts and Reels planned for you, so customers see you are active.",
  },
  {
    icon: MapPin,
    t: "Google Business profile",
    d: "Your shop or service shows up on Google Maps with photos, timings and a call button.",
  },
  {
    icon: MessageCircle,
    t: "WhatsApp enquiries",
    d: "Every page leads to one WhatsApp chat, with a ready message, so you get the enquiry straight away.",
  },
  {
    icon: Target,
    t: "Local ads, only if needed",
    d: "Small Meta and Google ads around Ambernath, Badlapur and Kalyan when you want more reach.",
  },
  {
    icon: Camera,
    t: "Photos & content help",
    d: "Simple guidance on what to shoot and what to post, week by week. No agency retainer needed.",
  },
];

const audience = [
  "Home food & tiffin",
  "Salons & parlours",
  "Boutiques & tailoring",
  "Tutors & classes",
  "Gyms & fitness",
  "Clinics & therapists",
  "Local retail shops",
  "Other home businesses",
];

const steps = [
  {
    n: "01",
    t: "A short call",
    d: "Tell me what you sell, who buys it, and what you already have online. Fifteen minutes is enough.",
  },
  {
    n: "02",
    t: "We plan and set up",
    d: "I write the page content, plan the first posts and guide the website setup through our web partner.",
  },
  {
    n: "03",
    t: "You go live",
    d: "Everything is checked before launch, then you get a simple weekly plan to keep posting.",
  },
];

function HomeBusiness() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section id="top" className="bg-ink py-20 text-ink-foreground lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-3xl">
              <p className="eyebrow !text-lime">For local shops &amp; home businesses</p>
              <h1 className="mt-6 text-[2.5rem] leading-[1.02] sm:text-6xl">
                A simple website, a proper Instagram, and{" "}
                <span className="text-lime">more enquiries</span>.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-foreground/75">
                For home food and tiffin, parlours, tutors, gyms, clinics and local shops in
                Ambernath, Badlapur, Kalyan and Thane. Start with the basics, done properly.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-lime px-6 py-3.5 text-sm font-medium text-primary transition hover:opacity-90"
                >
                  Chat on WhatsApp
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 border border-primary-foreground/30 px-6 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary-foreground/10"
                >
                  Send an enquiry
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
              <p className="mt-9 flex items-start gap-2.5 border-t border-primary-foreground/15 pt-5 text-sm text-ink-foreground/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" strokeWidth={1.5} />
                <span>Based in Ambernath · Serving Ambernath, Badlapur, Kalyan &amp; Thane</span>
              </p>
            </Reveal>
          </div>
        </section>

        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">01 / What you get</p>
              <h2 className="mt-5 text-4xl leading-[1.05] text-foreground sm:text-5xl">
                The basics, set up once and set up right.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                No big agency retainer. You get the small set of things a local business needs to
                look real online and to receive enquiries.
              </p>
            </Reveal>
            <div className="mt-14 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
              {deliverables.map((item) => (
                <Reveal key={item.t} className="border-b border-r border-border p-8">
                  <item.icon className="h-5 w-5 text-gold" strokeWidth={1.5} />
                  <h3 className="mt-8 text-xl leading-tight text-foreground">{item.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <p className="eyebrow">02 / Who this is for</p>
                <h2 className="mt-5 text-4xl leading-[1.05] text-foreground sm:text-5xl">
                  Businesses run from home, a shop or a single chair.
                </h2>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  If customers find you on WhatsApp forwards and word of mouth today, this gives
                  them one clean place to check you and one easy way to ask.
                </p>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {audience.map((a) => (
                  <li
                    key={a}
                    className="rounded-full border border-border px-4 py-2 text-sm text-foreground"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-border py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <p className="eyebrow">03 / How it works</p>
              <h2 className="mt-5 text-4xl leading-[1.05] text-foreground sm:text-5xl">
                Three steps, no jargon.
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-px bg-border sm:grid-cols-3">
              {steps.map((s) => (
                <Reveal key={s.n} className="bg-background p-8">
                  <span className="font-display text-sm text-muted-foreground">{s.n}</span>
                  <h3 className="mt-10 text-xl leading-tight text-foreground">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10">
              <p className="text-sm text-muted-foreground">
                Need marketplace or D2C consulting instead?{" "}
                <a
                  href="/#services"
                  className="text-foreground underline underline-offset-4 hover:text-gold"
                >
                  See the full services
                </a>
                .
              </p>
            </Reveal>
          </div>
        </section>

        <section className="bg-ink py-20 text-ink-foreground lg:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-3xl">
              <h2 className="text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">
                Ready to be found on Google and give customers{" "}
                <span className="text-lime">a clear place to ask?</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg text-ink-foreground/70">
                Send a message with your business name and area. I will reply with what you need
                first.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 bg-lime px-6 py-3.5 text-sm font-medium text-primary transition hover:opacity-90"
                >
                  Chat on WhatsApp
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={`tel:+${site.phoneDigits}`}
                  className="group inline-flex items-center gap-2 border border-primary-foreground/30 px-6 py-3.5 text-sm font-medium text-primary-foreground transition hover:bg-primary-foreground/10"
                >
                  Call {site.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
