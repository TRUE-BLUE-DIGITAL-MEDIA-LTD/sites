"use client";

import { useState } from "react";
import Rich from "@/components/Rich";
import { content } from "@/content";
import { submitNetlifyForm } from "@/lib/netlify-form";

const text = content.site.evaluation;

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "my-[3px] block w-full rounded-none border-0 bg-white px-[10px] text-base text-black placeholder:text-[#757575] focus:outline focus:outline-1 focus:outline-brand md:text-[15px]";

// The "Free Evaluation" form shown above the footer on every page.
// Field names must match the form declared in public/__forms.html.
export default function EvaluationForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    try {
      await submitNetlifyForm(e.currentTarget);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="animate-fade-in px-[15px] py-10 text-center text-lg text-slate">
        <Rich text={text.sent} />
      </p>
    );
  }

  return (
    // method="post" only matters if the form is submitted before the page's
    // scripts have loaded: Netlify then still receives it, and the visitor's
    // details are not put in the address bar.
    <form name="evaluation" method="post" onSubmit={onSubmit} className="mt-5 py-[15px]">
      <input type="hidden" name="form-name" value="evaluation" />
      <p hidden>
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} />
        </label>
      </p>

      <div className="grid md:grid-cols-2">
        <div className="mt-[10px] px-[15px]">
          <input
            name="first-name"
            type="text"
            required
            placeholder={text.firstNamePlaceholder}
            aria-label={text.firstNamePlaceholder}
            className={`${fieldClass} h-10`}
          />
        </div>
        <div className="mt-[10px] px-[15px]">
          <input
            name="last-name"
            type="text"
            required
            placeholder={text.lastNamePlaceholder}
            aria-label={text.lastNamePlaceholder}
            className={`${fieldClass} h-10`}
          />
        </div>
        <div className="mt-[10px] px-[15px]">
          <input
            name="phone"
            type="tel"
            required
            pattern="[0-9+\(\)\-.\s]+"
            title="Phone number"
            placeholder={text.phonePlaceholder}
            aria-label={text.phonePlaceholder}
            className={`${fieldClass} h-10`}
          />
        </div>
        <div className="mt-[10px] px-[15px]">
          <input
            name="email"
            type="email"
            placeholder={text.emailPlaceholder}
            aria-label={text.emailPlaceholder}
            className={`${fieldClass} h-10`}
          />
        </div>
        <div className="mt-[10px] px-[15px] md:col-span-2">
          <textarea
            name="message"
            placeholder={text.messagePlaceholder}
            aria-label={text.messagePlaceholder}
            className={`${fieldClass} h-20 p-[10px] md:text-base`}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mx-auto mt-5 block h-[50px] w-[273px] max-w-full border-2 border-brand text-base text-brand transition-colors duration-200 hover:border-transparent hover:bg-brand hover:text-white disabled:opacity-60 mb-5 md:h-[51px] md:w-[280px]"
      >
        {status === "sending" ? text.sending : text.button}
      </button>
      {status === "error" && (
        <p role="alert" className="mt-4 text-center text-sm text-[#b00020]">
          <Rich text={text.error} />
        </p>
      )}
    </form>
  );
}
