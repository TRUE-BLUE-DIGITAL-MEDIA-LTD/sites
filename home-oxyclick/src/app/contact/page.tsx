import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Rich from "@/components/Rich";
import { content } from "@/content";

const { contact } = content;

export const metadata: Metadata = {
  title: contact.seoTitle,
  openGraph: { title: contact.seoTitle, url: "/contact" },
};

export default function Contact() {
  return (
    <section className="bg-black px-6 py-[70px] md:px-10 lg:pb-[103px]">
      <div className="mx-auto grid max-w-[1200px] gap-14 lg:grid-cols-2 lg:gap-9">
        <div>
          <h1 className="font-rubik text-[35px] font-medium text-white">
            <Rich text={contact.title} accent="text-brand" />
          </h1>
          <div className="mt-[18px] max-w-[460px] space-y-[27px] font-rubik text-lg leading-[27px] text-white">
            {contact.paragraphs.map((paragraph, i) => (
              <p key={i}>
                <Rich text={paragraph} />
              </p>
            ))}
          </div>
        </div>

        <div>
          <hr className="mt-[10px] border-t border-brand" />
          <h2 className="mt-[82px] font-rubik text-2xl font-bold text-white">
            <Rich text={contact.formTitle} accent="text-brand" />
          </h2>
          <div className="mt-[45px]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
