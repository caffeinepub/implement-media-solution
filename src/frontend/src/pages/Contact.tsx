import { useScrollReveal } from "@/hooks/useScrollReveal";
import { CheckCircle, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { useEffect, useState } from "react";

const serviceOptions = [
  "Web Development",
  "Software Solutions",
  "Media Solutions",
  "Streaming Services",
  "Surveillance Systems",
  "Digital Marketing",
  "General Inquiry",
];

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required";
  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email address";
  if (!form.service) errors.service = "Please select a service";
  if (!form.message.trim()) errors.message = "Message is required";
  else if (form.message.trim().length < 20)
    errors.message = "Message must be at least 20 characters";
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  useScrollReveal();

  useEffect(() => {
    document.title = "Contact Us | Implement Media Solution";
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate(form);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Focus first error field
      const firstErrorField = Object.keys(newErrors)[0];
      const el = document.getElementById(`contact-${firstErrorField}`);
      el?.focus();
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({ name: "", email: "", service: "", message: "" });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <main className="pt-20">
      {/* ===== PAGE HERO ===== */}
      <section className="relative py-24 overflow-hidden hero-bg">
        <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-60 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.65 0.2 220 / 0.15) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-4 animate-fade-in">
            Get in Touch
          </p>
          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white mb-6 animate-slide-up">
            Contact <span className="gradient-text">Us</span>
          </h1>
          <p
            className="text-[oklch(0.65_0.06_240)] text-xl max-w-2xl mx-auto animate-slide-up"
            style={{ animationDelay: "0.15s" }}
          >
            Have a project in mind? We'd love to hear from you. Send us a
            message and we'll get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* ===== CONTACT CONTENT ===== */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-3 reveal">
                  Contact Details
                </p>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-white reveal reveal-delay-1">
                  Let's Start a{" "}
                  <span className="gradient-text">Conversation</span>
                </h2>
              </div>

              {/* Contact Cards */}
              <div className="flex flex-col gap-4 reveal reveal-delay-2">
                {/* Email */}
                <a
                  href="mailto:inc.mohsin@gmail.com"
                  className="glass-card p-5 flex items-start gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{
                      background: "oklch(0.65 0.2 220 / 0.15)",
                      border: "1px solid oklch(0.65 0.2 220 / 0.3)",
                    }}
                  >
                    <Mail className="w-5 h-5 text-[oklch(0.75_0.18_200)]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.5_0.04_240)] mb-1">
                      Email
                    </p>
                    <p className="text-white text-sm font-medium group-hover:text-[oklch(0.75_0.18_200)] transition-colors">
                      inc.mohsin@gmail.com
                    </p>
                  </div>
                </a>

                {/* Phone 1 */}
                <a
                  href="tel:+916301573320"
                  className="glass-card p-5 flex items-start gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{
                      background: "oklch(0.65 0.2 220 / 0.15)",
                      border: "1px solid oklch(0.65 0.2 220 / 0.3)",
                    }}
                  >
                    <Phone className="w-5 h-5 text-[oklch(0.75_0.18_200)]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.5_0.04_240)] mb-1">
                      Phone
                    </p>
                    <p className="text-white text-sm font-medium group-hover:text-[oklch(0.75_0.18_200)] transition-colors">
                      +91 6301573320
                    </p>
                  </div>
                </a>

                {/* Phone 2 */}
                <a
                  href="tel:+917842315100"
                  className="glass-card p-5 flex items-start gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{
                      background: "oklch(0.65 0.2 220 / 0.15)",
                      border: "1px solid oklch(0.65 0.2 220 / 0.3)",
                    }}
                  >
                    <Phone className="w-5 h-5 text-[oklch(0.75_0.18_200)]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.5_0.04_240)] mb-1">
                      Phone (Alt)
                    </p>
                    <p className="text-white text-sm font-medium group-hover:text-[oklch(0.75_0.18_200)] transition-colors">
                      +91 7842315100
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="glass-card p-5 flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "oklch(0.65 0.2 220 / 0.15)",
                      border: "1px solid oklch(0.65 0.2 220 / 0.3)",
                    }}
                  >
                    <MapPin className="w-5 h-5 text-[oklch(0.75_0.18_200)]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.5_0.04_240)] mb-1">
                      Location
                    </p>
                    <p className="text-white text-sm font-medium">India</p>
                  </div>
                </div>

                {/* Response time */}
                <div className="glass-card p-5 flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "oklch(0.65 0.2 220 / 0.15)",
                      border: "1px solid oklch(0.65 0.2 220 / 0.3)",
                    }}
                  >
                    <Clock className="w-5 h-5 text-[oklch(0.75_0.18_200)]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.5_0.04_240)] mb-1">
                      Response Time
                    </p>
                    <p className="text-white text-sm font-medium">
                      Within 24 Hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 reveal reveal-delay-2">
              <div
                className="rounded-2xl p-8 relative overflow-hidden"
                style={{
                  background: "oklch(0.14 0.03 252 / 0.8)",
                  border: "1px solid oklch(0.65 0.2 220 / 0.2)",
                  boxShadow:
                    "0 24px 80px rgba(0,0,0,0.4), inset 0 1px 0 oklch(1 0 0 / 0.04)",
                }}
              >
                <div
                  className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.65 0.2 220 / 0.08) 0%, transparent 70%)",
                    filter: "blur(40px)",
                  }}
                />

                {submitted ? (
                  <div
                    data-ocid="contact.success_state"
                    className="relative z-10 flex flex-col items-center gap-5 py-12 text-center"
                  >
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center"
                      style={{
                        background: "oklch(0.65 0.2 220 / 0.15)",
                        border: "1px solid oklch(0.65 0.2 220 / 0.3)",
                      }}
                    >
                      <CheckCircle className="w-10 h-10 text-[oklch(0.75_0.18_200)]" />
                    </div>
                    <h3 className="font-display text-2xl font-black text-white">
                      Message Sent!
                    </h3>
                    <p className="text-[oklch(0.6_0.04_240)] max-w-sm">
                      Thank you,{" "}
                      <span className="text-white font-semibold">
                        {form.name}
                      </span>
                      ! We've received your message and will get back to you at{" "}
                      <span className="text-[oklch(0.75_0.18_200)]">
                        {form.email}
                      </span>{" "}
                      within 24 hours.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white btn-glow"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="relative z-10 flex flex-col gap-5"
                    noValidate
                  >
                    <div>
                      <h2 className="font-display font-black text-2xl text-white mb-1">
                        Send Us a Message
                      </h2>
                      <p className="text-sm text-[oklch(0.6_0.04_240)]">
                        Fill in the form and we'll respond within 24 hours.
                      </p>
                    </div>

                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[oklch(0.7_0.05_240)] mb-2 uppercase tracking-wide"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        data-ocid="contact.name_input"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        autoComplete="name"
                        aria-describedby={
                          errors.name ? "contact-name-error" : undefined
                        }
                        aria-invalid={!!errors.name}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="text-[oklch(0.65_0.22_25)] text-xs mt-1.5 flex items-center gap-1"
                        >
                          <span>⚠</span> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[oklch(0.7_0.05_240)] mb-2 uppercase tracking-wide"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        data-ocid="contact.email_input"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        autoComplete="email"
                        aria-describedby={
                          errors.email ? "contact-email-error" : undefined
                        }
                        aria-invalid={!!errors.email}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="text-[oklch(0.65_0.22_25)] text-xs mt-1.5 flex items-center gap-1"
                        >
                          <span>⚠</span> {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Service */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-[oklch(0.7_0.05_240)] mb-2 uppercase tracking-wide"
                      >
                        Service Type *
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        data-ocid="contact.service_select"
                        value={form.service}
                        onChange={handleChange}
                        aria-describedby={
                          errors.service ? "contact-service-error" : undefined
                        }
                        aria-invalid={!!errors.service}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm appearance-none cursor-pointer"
                      >
                        <option value="" disabled>
                          Select a service...
                        </option>
                        {serviceOptions.map((opt) => (
                          <option
                            key={opt}
                            value={opt}
                            style={{ background: "oklch(0.15 0.03 252)" }}
                          >
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="contact-service-error"
                          className="text-[oklch(0.65_0.22_25)] text-xs mt-1.5 flex items-center gap-1"
                        >
                          <span>⚠</span> {errors.service}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[oklch(0.7_0.05_240)] mb-2 uppercase tracking-wide"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        data-ocid="contact.message_textarea"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your project, requirements, or questions..."
                        rows={5}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        aria-invalid={!!errors.message}
                        className="form-input w-full px-4 py-3 rounded-xl text-sm resize-none"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="text-[oklch(0.65_0.22_25)] text-xs mt-1.5 flex items-center gap-1"
                        >
                          <span>⚠</span> {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      data-ocid="contact.submit_button"
                      className="btn-glow flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white mt-1"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MAP PLACEHOLDER ===== */}
      <section className="pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div
            className="rounded-2xl overflow-hidden h-64 flex items-center justify-center reveal"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.14 0.03 252), oklch(0.16 0.04 245))",
              border: "1px solid oklch(0.65 0.2 220 / 0.15)",
            }}
          >
            <div className="text-center">
              <MapPin className="w-10 h-10 text-[oklch(0.65_0.2_220)] mx-auto mb-3 animate-pulse-glow" />
              <p className="font-heading font-bold text-white text-lg mb-1">
                Implement Media Solution Pvt Ltd
              </p>
              <p className="text-sm text-[oklch(0.5_0.04_240)]">India</p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.map_marker"
                className="inline-flex items-center gap-1.5 mt-4 text-xs text-[oklch(0.65_0.2_220)] hover:text-[oklch(0.75_0.18_200)] transition-colors font-semibold"
              >
                View on Google Maps →
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
