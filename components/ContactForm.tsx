'use client'; // Client component for interactivity

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm({ formFields, buttonText }: { formFields: any[], buttonText?: string }) {
  const [status, setStatus] = useState<null | "idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    // Honeypot spam check (hidden field)
    const hpInput = formRef.current.querySelector('input[name="homepage"]') as HTMLInputElement | null;
    if (hpInput && hpInput.value.trim() !== "") {
      setErrorMessage("Spam detected.");
      setStatus("error");
      return;
    }

    // Use built-in HTML5 validation first
    if (!formRef.current.checkValidity()) {
      formRef.current.reportValidity();
      return;
    }

    // Basic email format check for the from_email field
    const emailInput = formRef.current.querySelector('input[name="from_email"]') as HTMLInputElement | null;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput && !emailRegex.test(emailInput.value)) {
      setErrorMessage("Please enter a valid email address.");
      setStatus("error");
      emailInput.focus();
      return;
    }

    setStatus("sending");
    setErrorMessage(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    if (!serviceId || !templateId || !publicKey) {
      setErrorMessage("Email service not configured. Set NEXT_PUBLIC_EMAILJS_* env vars.");
      setStatus("error");
      return;
    }

    try {
      if (!formRef.current) throw new Error("Form reference is missing");

      // set timestamp for the template (hidden input named "time")
      const timeInput = formRef.current.querySelector('input[name="time"]') as HTMLInputElement | null;
      if (timeInput) timeInput.value = new Date().toLocaleString();

      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setStatus("success");
      // Optionally reset the form
      formRef.current.reset();
    } catch (err: any) {
      console.error("EmailJS error:", err);
      setErrorMessage(err?.text || err?.message || "Failed to send message");
      setStatus("error");
    }
  };

  // Clear errors on user input
  const handleInput = () => {
    if (status === "error") setStatus("idle");
    setErrorMessage(null);
  };

  return (
    <form
      ref={formRef}
        className="mx-4 sm:mx-auto max-w-[calc(100%-2rem)] sm:max-w-md md:max-w-2xl lg:max-w-4xl bg-gray-200 dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700"
      onSubmit={handleSubmit}
    >
      {formFields?.map((field: any, i: number) => (
        <div key={i} className="mb-4">
          <label
            htmlFor={field.name}
            className="block text-gray-800 dark:text-gray-200 text-sm font-medium mb-2"
          >
            {field.label}
          </label>

          {field.type === "textarea" ? (
            <textarea
              id={field.name}
              name={field.name}
              rows={5}
              placeholder={field.placeholder || ""}
              required={field.required}
              maxLength={field.maxLength || 2000}
              onInput={handleInput}
              className="w-full px-4 py-2 border border-gray-200 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 dark:focus:ring-slate-900/20"
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || "text"}
              placeholder={field.placeholder || ""}
              required={field.required}
              maxLength={field.maxLength || (field.name === 'from_email' ? 254 : 255)}
              onInput={handleInput}
              className="w-full px-4 py-2 border border-gray-200 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200 dark:focus:ring-slate-900/20"
            />
          )}
        </div>
      ))}

      {/* honeypot field - visually hidden but present for bots */}
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden>
        <label htmlFor="homepage">Leave this field blank</label>
        <input id="homepage" name="homepage" type="text" autoComplete="off" tabIndex={-1} />
      </div>

      {/* hidden timestamp for the EmailJS template */}
      <input type="hidden" name="time" />

      <button
        type="submit"
        disabled={status === "sending"}
        className={`w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-4 focus:ring-slate-900/30 ${status === "sending" ? "opacity-60 cursor-not-allowed" : ""}`}
      >
        {status === "sending" ? "Sending..." : (buttonText || "Send")}
      </button>

      {status === "success" && (
        <p className="text-green-600 dark:text-green-400 mt-4 text-center">Message sent — thank you!</p>
      )}

      {status === "error" && (
        <p className="text-red-600 dark:text-red-400 mt-4 text-center">{errorMessage || "Failed to send message."}</p>
      )}
    </form>
  );
}
