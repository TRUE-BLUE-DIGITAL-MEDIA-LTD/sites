"use client";

import { useState } from "react";
import Rich from "@/components/Rich";
import { content } from "@/content";
import { submitNetlifyForm } from "@/lib/netlify-form";

const { form } = content.contact;

type Status = "idle" | "sending" | "sent" | "error";

const labelClass = "block text-[15px] font-light leading-[30px] text-black";
const fieldClass =
  "mt-[3px] block w-full rounded-none border-0 border-b border-[#e3e3e3] bg-transparent px-[10px] text-base text-body focus:border-brand focus:outline-none";

export default function ContactForm() {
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
      <p
        role="status"
        className="animate-fade-in px-[14px] py-10 text-[15px] leading-[30px] text-black"
      >
        <Rich text={form.sent} />
      </p>
    );
  }

  return (
    <form
      name="contact"
      onSubmit={onSubmit}
      className="max-w-[342px] px-[15px] pb-[35px] pt-[15px] md:max-w-[546px] md:px-[14px]"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p hidden>
        <label>
          Leave this empty: <input name="bot-field" tabIndex={-1} />
        </label>
      </p>

      <div>
        <label htmlFor="contact-name" className={labelClass}>
          {form.name}
        </label>
        <input id="contact-name" name="name" type="text" required className={`${fieldClass} h-[30px]`} />
      </div>
      <div className="mt-[23px]">
        <label htmlFor="contact-email" className={labelClass}>
          {form.email}
        </label>
        <input id="contact-email" name="email" type="email" required className={`${fieldClass} h-[30px]`} />
      </div>
      <div className="mt-[23px]">
        <label htmlFor="contact-phone" className={labelClass}>
          {form.phone}
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          required
          pattern="[\d\s+,\-.\(\)]*\d[\d\s+,\-.\(\)]*"
          title={form.phoneHint}
          className={`${fieldClass} h-[30px]`}
        />
      </div>
      <div className="mt-[23px]">
        <label htmlFor="contact-service" className={labelClass}>
          {form.service}
        </label>
        <select
          id="contact-service"
          name="service"
          required
          defaultValue=""
          className={`${fieldClass} h-[30px] appearance-none`}
        >
          <option value="" disabled hidden />
          {form.services.map((s, i) => (
            <option key={i}>{s}</option>
          ))}
        </select>
      </div>
      <div className="mt-[23px]">
        <label htmlFor="contact-message" className={labelClass}>
          {form.message}
        </label>
        <textarea id="contact-message" name="message" className={`${fieldClass} h-[50px] py-[10px]`} />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-[53px] h-[49px] w-full cursor-pointer rounded-[50px] border-2 border-steel bg-white text-base text-brand transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white disabled:opacity-60 md:ml-px md:h-[55px] md:w-[200px]"
      >
        {status === "sending" ? form.sending : form.button}
      </button>
      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          <Rich text={form.error} />
        </p>
      )}
    </form>
  );
}
