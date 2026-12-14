import { useRef, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { site } from "@/lib/site";

const fieldClass =
  "w-full border-b border-border bg-transparent py-3 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";

const NEEDS = [
  "Marketplace Management",
  "Performance Marketing & PPC",
  "Support Operations",
  "Inventory & Pricing",
  "D2C Website & GTM",
  "Catalog & PDP",
  "Social Media Management",
  "Website for my business",
  "Local / home business package",
  "Ads (Meta / Google)",
  "Not sure yet",
];

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="eyebrow">
        {label}
        {required && <span className="text-gold"> *</span>}
      </span>
      <input
        className={`${fieldClass} mt-1`}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
      />
    </label>
  );
}

export function ContactForm() {
  const [emailDraftStarted, setEmailDraftStarted] = useState(false);
  const [needError, setNeedError] = useState(false);
  const needsRef = useRef<HTMLFieldSetElement>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const needs = formData.getAll("need").map(String);

    if (needs.length === 0) {
      setNeedError(true);
      needsRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    setNeedError(false);

    const body = [
      `Name: ${formData.get("name") || "Not provided"}`,
      `Phone / WhatsApp: ${formData.get("phone") || "Not provided"}`,
      `Email: ${formData.get("email") || "Not provided"}`,
      `Business / Company: ${formData.get("company") || "Not provided"}`,
      `Website / Store URL: ${formData.get("website") || "Not provided"}`,
      `Area of help: ${needs.join(", ")}`,
      `Message: ${formData.get("message") || "Not provided"}`,
    ].join("\n");
    const subject = `Website enquiry from ${formData.get("name")}`;

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setEmailDraftStarted(true);
  }

  if (emailDraftStarted) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center border border-border bg-card px-6 py-20 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="h-5 w-5" />
        </span>
        <h3 className="mt-6 text-2xl text-foreground">Your enquiry is ready to send.</h3>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          Your email app should open with the details filled in. Send the email to complete your
          enquiry.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-4 text-sm text-foreground underline underline-offset-4"
        >
          Open an email to {site.email}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-7 sm:grid-cols-2">
      <Field label="Name" name="name" required placeholder="Your name" />
      <Field
        label="Phone / WhatsApp"
        name="phone"
        type="tel"
        required
        placeholder="+91 00000 00000"
      />
      <Field label="Email (optional)" name="email" type="email" placeholder="you@company.com" />
      <Field label="Business / Company" name="company" placeholder="Company" />
      <div className="sm:col-span-2">
        <Field label="Website / Store URL" name="website" placeholder="https://" />
      </div>

      <fieldset
        ref={needsRef}
        className="sm:col-span-2"
        aria-invalid={needError}
        aria-describedby={needError ? "need-error" : undefined}
        onChange={() => setNeedError(false)}
      >
        <legend className="eyebrow">
          What do you need help with<span className="text-gold"> *</span>
        </legend>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {NEEDS.map((need) => (
            <label key={need} className="flex cursor-pointer items-start gap-2.5 text-sm">
              <input
                type="checkbox"
                name="need"
                value={need}
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
              />
              <span className="leading-snug text-foreground">{need}</span>
            </label>
          ))}
        </div>
        {needError && (
          <p id="need-error" role="alert" className="mt-3 text-sm text-destructive">
            Please choose at least one area.
          </p>
        )}
      </fieldset>

      <label className="block sm:col-span-2">
        <span className="eyebrow">Message</span>
        <textarea
          className={`${fieldClass} mt-1 resize-none`}
          name="message"
          rows={4}
          placeholder="Tell me a little about the business and where you'd like to grow."
        />
      </label>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="w-full bg-primary px-8 py-4 text-sm tracking-wide text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
        >
          Send an enquiry →
        </button>
      </div>
    </form>
  );
}
