'use client'; // Client component for interactivity

import { useState } from "react";

export default function ContactForm({ formFields, buttonText }: { formFields: any[], buttonText?: string }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form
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

      <button
        type="submit"
        className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors"
      >
        {buttonText || "Send"}
      </button>

      {submitted && (
        <p className="text-green-600 dark:text-green-400 mt-4 text-center">
          Form submitted!
        </p>
      )}
    </form>
  );
}
