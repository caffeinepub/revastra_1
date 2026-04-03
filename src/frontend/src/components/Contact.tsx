import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import SectionDivider from "./SectionDivider";

const contactDetails = [
  {
    label: "Email",
    value: "namaste@revastra.in",
    href: "mailto:namaste@revastra.in",
    renderIcon: () => <EmailIcon />,
  },
  {
    label: "Phone",
    value: "+91 80778 51805",
    href: "tel:+918077851805",
    renderIcon: () => <PhoneIcon />,
  },
  {
    label: "WhatsApp",
    value: "+91 80778 51805",
    href: "https://wa.me/918077851805",
    renderIcon: () => <WhatsAppIcon />,
  },
  {
    label: "Instagram",
    value: "@revastra.in",
    href: "https://instagram.com/revastra.in",
    renderIcon: () => <InstagramIcon />,
  },
];

export default function Contact() {
  const { actor } = useActor();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    if (!actor) {
      toast.error("Connection unavailable. Please try again.");
      return;
    }
    setStatus("loading");
    try {
      await actor.submitContactForm(name.trim(), email.trim(), message.trim());
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      toast.success("Message sent! We'll get back to you soon.");
    } catch (err) {
      console.error(err);
      setStatus("error");
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <SectionDivider />
      <section
        id="contact"
        className="py-20 lg:py-28 bg-brand-green"
        aria-label="Contact Revastra"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: info */}
            <div className="text-white">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-marigold mb-3 block">
                Get in Touch
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
                Talk to Us
              </h2>
              <p className="text-brand-marigold font-semibold text-lg mb-2">
                We're here and happy to hear from you.
              </p>
              <p className="text-white/75 mb-10 leading-relaxed">
                Have a question, bulk order inquiry, or just want to say hello —
                we're here. Send us a message!
              </p>

              <div className="space-y-4">
                {contactDetails.map((detail) => (
                  <a
                    key={detail.label}
                    href={detail.href}
                    target={
                      detail.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      detail.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    data-ocid="contact.link"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-white flex-shrink-0 group-hover:bg-brand-saffron group-hover:text-brand-brown transition-colors">
                      {detail.renderIcon()}
                    </div>
                    <div>
                      <p className="text-xs text-white/60 font-medium">
                        {detail.label}
                      </p>
                      <p className="text-sm font-semibold text-white group-hover:text-brand-marigold transition-colors">
                        {detail.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div
              className="bg-background rounded-2xl p-8 shadow-card"
              data-ocid="contact.card"
            >
              {status === "success" ? (
                <div
                  className="flex flex-col items-center justify-center gap-4 py-12 text-center"
                  data-ocid="contact.success_state"
                >
                  <div className="w-16 h-16 rounded-full bg-brand-saffron/20 flex items-center justify-center">
                    <CheckIcon className="w-8 h-8 text-brand-saffron" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-brand-brown">
                    Message Sent! 🙏
                  </h3>
                  <p className="text-brand-brown-mid text-sm">
                    We'll get back to you within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="mt-2 text-sm text-brand-saffron underline underline-offset-2 font-semibold"
                    onClick={() => setStatus("idle")}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  data-ocid="contact.modal"
                >
                  <h3 className="font-serif text-lg font-bold text-brand-brown mb-1">
                    Send Message
                  </h3>
                  <p className="text-xs text-brand-brown-mid mb-6">
                    We're here and happy to hear from you.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-brand-brown-mid mb-1.5 uppercase tracking-wide"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        data-ocid="contact.input"
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-beige bg-brand-cream-dark text-brand-brown text-sm placeholder:text-brand-brown-mid/50 focus:outline-none focus:ring-2 focus:ring-brand-saffron/30 focus:border-brand-saffron transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-brand-brown-mid mb-1.5 uppercase tracking-wide"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        data-ocid="contact.input"
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-beige bg-brand-cream-dark text-brand-brown text-sm placeholder:text-brand-brown-mid/50 focus:outline-none focus:ring-2 focus:ring-brand-saffron/30 focus:border-brand-saffron transition-colors"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-bold text-brand-brown-mid mb-1.5 uppercase tracking-wide"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder="Your Message…"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        data-ocid="contact.textarea"
                        className="w-full px-4 py-2.5 rounded-xl border border-brand-beige bg-brand-cream-dark text-brand-brown text-sm placeholder:text-brand-brown-mid/50 focus:outline-none focus:ring-2 focus:ring-brand-saffron/30 focus:border-brand-saffron transition-colors resize-none"
                        required
                      />
                    </div>

                    {status === "error" && (
                      <p
                        className="text-xs text-red-600"
                        data-ocid="contact.error_state"
                      >
                        Something went wrong. Please try again.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading"}
                      data-ocid="contact.submit_button"
                      className="w-full py-3 rounded-xl bg-brand-saffron text-brand-brown text-sm font-bold hover:bg-brand-marigold transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:shadow-saffron"
                    >
                      {status === "loading" ? (
                        <>
                          <SpinnerIcon className="w-4 h-4 animate-spin" />
                          Sending…
                        </>
                      ) : (
                        "Send Message 🙏"
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function EmailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11.5 19.79 19.79 0 01.01 2.82 2 2 0 012 .65h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.43a16 16 0 006 6l1.35-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function SpinnerIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    </svg>
  );
}
