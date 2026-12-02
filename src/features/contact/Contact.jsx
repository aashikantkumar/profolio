import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Helmet, HelmetProvider } from "react-helmet-async";
import emailjs from "@emailjs/browser";
import PageHeading from "../../components/PageHeading";
import ContactSocials from "./ContactSocials";
export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name: "", email: "", subject: "", textmessage: "" },
  });
  async function sendEmail() {
    setStatus("");
    const { VITE_SERVICE_ID, VITE_TEMPLATE_ID, VITE_EMAILJS_KEY } = import.meta
      .env;
    if (!VITE_SERVICE_ID || !VITE_TEMPLATE_ID || !VITE_EMAILJS_KEY) {
      setStatus(
        "The form is currently unavailable. Please reach me using the email link.",
      );
      return;
    }
    try {
      await emailjs.sendForm(
        VITE_SERVICE_ID,
        VITE_TEMPLATE_ID,
        formRef.current,
        VITE_EMAILJS_KEY,
      );
      reset();
      setStatus(
        "Thank you. Your message has been sent — I’ll get back to you soon.",
      );
    } catch {
      setStatus(
        "Your message couldn’t be sent. Your text is still here; please try again or use the email link.",
      );
    }
  }
  const fields = [
    ["name", "Your name", "text"],
    ["email", "Email address", "email"],
    ["subject", "What’s on your mind?", "text"],
  ];
  return (
    <HelmetProvider>
      <Helmet>
        <title>Aashikant Kumar | Contact</title>
      </Helmet>
      <PageHeading
        eyebrow="06 / SAY HELLO"
        title="Good things start"
        accent="with a conversation."
        description="An idea, a collaboration, a question, or just a hello. I’d love to hear what you’re thinking."
      />
      <div className="paper-contact-grid">
        <ContactSocials />
        <form
          ref={formRef}
          className="paper-form"
          onSubmit={handleSubmit(sendEmail)}
        >
          <h2 className="paper-section-heading">Leave a little note.</h2>
          {fields.map(([name, label, type]) => (
            <div className="paper-field" key={name}>
              <label htmlFor={name}>{label}</label>
              <input
                id={name}
                type={type}
                autoComplete={
                  name === "name" ? "name" : name === "email" ? "email" : "off"
                }
                aria-invalid={!!errors[name]}
                aria-describedby={errors[name] ? `${name}-error` : undefined}
                {...register(name, {
                  required:
                    name === "subject"
                      ? "Please add a subject."
                      : `${label} is required.`,
                  validate: (value) =>
                    value.trim().length > 0 || "Please enter a value.",
                  ...(name === "email"
                    ? {
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Please enter a valid email address.",
                        },
                      }
                    : {}),
                })}
              />
              {errors[name] && (
                <span className="paper-form-error" id={`${name}-error`}>
                  {errors[name].message}
                </span>
              )}
            </div>
          ))}
          <div className="paper-field">
            <label htmlFor="textmessage">Your message</label>
            <textarea
              id="textmessage"
              rows="5"
              aria-invalid={!!errors.textmessage}
              aria-describedby={
                errors.textmessage ? "textmessage-error" : undefined
              }
              {...register("textmessage", {
                required: "Please write a message.",
                validate: (value) =>
                  value.trim().length >= 5 ||
                  "Please write at least 5 characters.",
              })}
            />
            {errors.textmessage && (
              <span className="paper-form-error" id="textmessage-error">
                {errors.textmessage.message}
              </span>
            )}
          </div>
          <button
            className="paper-action"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending your note…" : "Send message ↗"}
          </button>
          <p className="paper-form-status" role="status" aria-live="polite">
            {status}
          </p>
        </form>
      </div>
    </HelmetProvider>
  );
}
