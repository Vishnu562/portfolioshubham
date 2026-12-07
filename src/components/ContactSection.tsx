import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import type { ContactConfig, SocialLinksConfig } from "../data/portfolio";

interface ContactSectionProps {
  contact: ContactConfig;
  social: SocialLinksConfig;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  collaborationType: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  collaborationType?: string;
  message?: string;
}

type SubmitStatus = "idle" | "submitting" | "sent" | "unconfigured" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ contact, social }: ContactSectionProps) {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    company: "",
    collaborationType: contact.collaborationOptions[0] ?? "Brand Collaboration",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const instagramUrl = social.instagramUrl.trim();
  const linkedinUrl = social.linkedinUrl.trim();
  const formEndpoint = contact.formEndpoint.trim();

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.collaborationType.trim()) {
      nextErrors.collaborationType = "Please select a collaboration type.";
    }

    if (!formData.message.trim()) {
      nextErrors.message = "Please enter a short message about your inquiry.";
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof FormState,
    value: string,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus !== "idle") {
      setSubmitStatus("idle");
      setStatusMessage("");
    }
  };

  const buildMailtoHref = () => {
    const subject = `[Portfolio Inquiry] ${formData.collaborationType} — ${formData.name.trim()}`;
    const bodyLines = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      formData.company.trim() ? `Company / Brand: ${formData.company.trim()}` : null,
      `Collaboration Type: ${formData.collaborationType}`,
      "",
      "Message:",
      formData.message.trim(),
    ].filter(Boolean);

    return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join("\n"),
    )}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus("error");
      setStatusMessage("Please fix the highlighted fields before submitting.");
      return;
    }

    if (!formEndpoint) {
      setSubmitStatus("unconfigured");
      setStatusMessage(
        `Automated form delivery is not configured yet (contact.formEndpoint is empty in src/data/portfolio.ts). Your inquiry was NOT sent automatically — please email ${contact.email} directly or use the email draft button below.`,
      );
      return;
    }

    setSubmitStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          collaborationType: formData.collaborationType,
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setSubmitStatus("sent");
      setStatusMessage("Thank you! Your inquiry has been delivered.");
      setFormData({
        name: "",
        email: "",
        company: "",
        collaborationType: contact.collaborationOptions[0] ?? "Brand Collaboration",
        message: "",
      });
    } catch {
      setSubmitStatus("error");
      setStatusMessage(
        `Unable to send the inquiry through the configured endpoint. Please email ${contact.email} directly.`,
      );
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Collaborations &amp; Bookings</span>
          <h2 id="contact-heading" className="section-title">
            {contact.heading}
          </h2>
          <p className="section-subtitle">
            Reach out for brand collaborations, live anchoring, voiceovers, digital storytelling,
            or acting inquiries.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3 className="contact-card__title">Direct Contact</h3>

            <div className="contact-list">
              <a href={`tel:${contact.phone}`} className="contact-item">
                <span className="contact-item__icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <span>
                  <span className="contact-item__label">Phone</span>
                  <span className="contact-item__value">{contact.phone}</span>
                </span>
              </a>

              <a href={`mailto:${contact.email}`} className="contact-item">
                <span className="contact-item__icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <span>
                  <span className="contact-item__label">Email</span>
                  <span className="contact-item__value">{contact.email}</span>
                </span>
              </a>
            </div>

            <h3 className="contact-card__title" style={{ fontSize: "1.05rem", marginBottom: "12px" }}>
              Social Profiles
            </h3>

            <div className="social-row">
              {instagramUrl ? (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <Instagram size={16} aria-hidden="true" />
                  <span>Instagram</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  disabled
                  aria-disabled="true"
                  title="Add Instagram URL in src/data/portfolio.ts to enable"
                >
                  <Instagram size={16} aria-hidden="true" />
                  <span>Instagram (Not Configured)</span>
                </button>
              )}

              {linkedinUrl ? (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  disabled
                  aria-disabled="true"
                  title="Add LinkedIn URL in src/data/portfolio.ts to enable"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn (Not Configured)</span>
                </button>
              )}
            </div>
          </div>

          {false && (
            <div className="contact-card">
              <h3 className="contact-card__title">Send an Inquiry</h3>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="form-input"
                      value={formData.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      onChange={(event) => handleChange("name", event.target.value)}
                    />
                    {errors.name && (
                      <span id="contact-name-error" className="form-error">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="form-input"
                      value={formData.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      onChange={(event) => handleChange("email", event.target.value)}
                    />
                    {errors.email && (
                      <span id="contact-email-error" className="form-error">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-company" className="form-label">
                      Company or Brand (Optional)
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      className="form-input"
                      value={formData.company}
                      onChange={(event) => handleChange("company", event.target.value)}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-collaboration" className="form-label">
                      Type of Collaboration <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-collaboration"
                      name="collaborationType"
                      required
                      className="form-select"
                      value={formData.collaborationType}
                      aria-invalid={Boolean(errors.collaborationType)}
                      aria-describedby={
                        errors.collaborationType ? "contact-collaboration-error" : undefined
                      }
                      onChange={(event) => handleChange("collaborationType", event.target.value)}
                    >
                      {contact.collaborationOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.collaborationType && (
                      <span id="contact-collaboration-error" className="form-error">
                        {errors.collaborationType}
                      </span>
                    )}
                  </div>

                  <div className="form-field form-field--full">
                    <label htmlFor="contact-message" className="form-label">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      className="form-textarea"
                      value={formData.message}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      onChange={(event) => handleChange("message", event.target.value)}
                    />
                    {errors.message && (
                      <span id="contact-message-error" className="form-error">
                        {errors.message}
                      </span>
                    )}
                  </div>
                </div>

                {!formEndpoint && submitStatus === "idle" && (
                  <div className="form-notice">
                    <strong>Email Delivery Setup Note:</strong> Automated form submission is not yet
                    connected to a backend or form endpoint. See <code>README.md</code> to connect{" "}
                    <code>contact.formEndpoint</code> in <code>src/data/portfolio.ts</code>.
                  </div>
                )}

                {submitStatus === "sent" && (
                  <div className="form-notice form-notice--success" role="status">
                    <CheckCircle2
                      size={16}
                      style={{ display: "inline", verticalAlign: "text-bottom", marginRight: "6px" }}
                      aria-hidden="true"
                    />
                    {statusMessage}
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="form-notice form-notice--error" role="alert">
                    <AlertCircle
                      size={16}
                      style={{ display: "inline", verticalAlign: "text-bottom", marginRight: "6px" }}
                      aria-hidden="true"
                    />
                    {statusMessage}
                  </div>
                )}

                {submitStatus === "unconfigured" && (
                  <div className="form-notice" role="status">
                    <AlertCircle
                      size={16}
                      style={{ display: "inline", verticalAlign: "text-bottom", marginRight: "6px" }}
                      aria-hidden="true"
                    />
                    {statusMessage}
                  </div>
                )}

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn--primary"
                    disabled={submitStatus === "submitting"}
                  >
                    <Send size={16} aria-hidden="true" />
                    <span>{submitStatus === "submitting" ? "Sending..." : "Send Inquiry"}</span>
                  </button>

                  {submitStatus === "unconfigured" && (
                    <a href={buildMailtoHref()} className="btn btn--secondary btn--sm">
                      <Mail size={15} aria-hidden="true" />
                      <span>Open Draft in Email App</span>
                    </a>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
