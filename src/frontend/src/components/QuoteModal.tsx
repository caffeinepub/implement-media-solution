import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle, Send, X } from "lucide-react";
import { useState } from "react";

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
}

const serviceOptions = [
  "Web Development",
  "Software Solutions",
  "Media Solutions",
  "Streaming Services",
  "Surveillance Systems",
  "Digital Marketing",
  "Other",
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
  return errors;
}

export default function QuoteModal({ open, onClose }: QuoteModalProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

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
      return;
    }
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setForm({ name: "", email: "", service: "", message: "" });
      setErrors({});
      setSubmitted(false);
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        data-ocid="quote.dialog"
        className="max-w-lg w-full border-0 p-0 overflow-hidden"
        style={{
          background: "oklch(0.13 0.03 252)",
          border: "1px solid oklch(0.65 0.2 220 / 0.25)",
          boxShadow:
            "0 0 60px oklch(0.65 0.2 220 / 0.2), 0 24px 80px rgba(0,0,0,0.6)",
        }}
      >
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-[oklch(0.65_0.2_220/0.15)]">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="font-display text-xl font-bold text-white">
                Get a Free Quote
              </DialogTitle>
              <p className="text-sm text-[oklch(0.6_0.04_240)] mt-1">
                Tell us about your project and we'll get back to you shortly.
              </p>
            </div>
            <button
              type="button"
              data-ocid="quote.close_button"
              onClick={handleClose}
              className="p-2 rounded-lg text-[oklch(0.6_0.04_240)] hover:text-white hover:bg-[oklch(0.65_0.2_220/0.15)] transition-all ml-4"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </DialogHeader>

        <div className="px-6 py-6">
          {submitted ? (
            <div
              data-ocid="quote.success_state"
              className="flex flex-col items-center gap-4 py-8 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-[oklch(0.65_0.2_220/0.15)] flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-[oklch(0.75_0.18_200)]" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Quote Request Sent!
              </h3>
              <p className="text-[oklch(0.6_0.04_240)] text-sm max-w-xs">
                Thank you,{" "}
                <span className="text-white font-medium">{form.name}</span>!
                We'll review your requirements and contact you at{" "}
                <span className="text-[oklch(0.75_0.18_200)]">
                  {form.email}
                </span>{" "}
                within 24 hours.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-4 px-6 py-2.5 rounded-lg text-sm font-semibold text-white btn-glow"
              >
                Close
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
              noValidate
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="quote-name"
                  className="block text-xs font-medium text-[oklch(0.75_0.05_240)] mb-1.5 uppercase tracking-wide"
                >
                  Full Name *
                </label>
                <input
                  id="quote-name"
                  name="name"
                  type="text"
                  data-ocid="quote.name_input"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  autoComplete="name"
                  className="form-input w-full px-4 py-2.5 rounded-lg text-sm"
                />
                {errors.name && (
                  <p className="text-[oklch(0.65_0.22_25)] text-xs mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="quote-email"
                  className="block text-xs font-medium text-[oklch(0.75_0.05_240)] mb-1.5 uppercase tracking-wide"
                >
                  Email Address *
                </label>
                <input
                  id="quote-email"
                  name="email"
                  type="email"
                  data-ocid="quote.email_input"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  autoComplete="email"
                  className="form-input w-full px-4 py-2.5 rounded-lg text-sm"
                />
                {errors.email && (
                  <p className="text-[oklch(0.65_0.22_25)] text-xs mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Service */}
              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-xs font-medium text-[oklch(0.75_0.05_240)] mb-1.5 uppercase tracking-wide"
                >
                  Service Type *
                </label>
                <select
                  id="quote-service"
                  name="service"
                  data-ocid="quote.service_select"
                  value={form.service}
                  onChange={handleChange}
                  className="form-input w-full px-4 py-2.5 rounded-lg text-sm appearance-none cursor-pointer"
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
                  <p className="text-[oklch(0.65_0.22_25)] text-xs mt-1">
                    {errors.service}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="quote-message"
                  className="block text-xs font-medium text-[oklch(0.75_0.05_240)] mb-1.5 uppercase tracking-wide"
                >
                  Project Details *
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  data-ocid="quote.message_textarea"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your project requirements..."
                  rows={4}
                  className="form-input w-full px-4 py-2.5 rounded-lg text-sm resize-none"
                />
                {errors.message && (
                  <p className="text-[oklch(0.65_0.22_25)] text-xs mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                data-ocid="quote.submit_button"
                className="btn-glow flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white mt-1"
              >
                <Send className="w-4 h-4" />
                Send Quote Request
              </button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
