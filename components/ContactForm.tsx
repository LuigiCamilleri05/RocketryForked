'use client'; // Client component for interactivity

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm({ formFields, buttonText }: { formFields: any[], buttonText?: string }) {
  const [status, setStatus] = useState<null | "idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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

  return (
    <form
      ref={formRef}
      className="w-full max-w-xl bg-gray-50 dark:bg-gray-900 p-8 rounded-2xl shadow-md mx-auto"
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
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || "text"}
              placeholder={field.placeholder || ""}
              required={field.required}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
        </div>
      ))}

      {/* hidden timestamp for the EmailJS template */}
      <input type="hidden" name="time" />

      <button
        type="submit"
        disabled={status === "sending"}
        className={`w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors ${status === "sending" ? "opacity-60 cursor-not-allowed" : ""}`}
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
