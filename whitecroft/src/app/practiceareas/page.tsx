import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import Rich from "@/components/Rich";
import { Heading, Rule } from "@/components/SectionHeading";
import { content } from "@/content";
import { pageMetadata } from "@/lib/metadata";

const page = content.practiceAreas;

export const metadata: Metadata = pageMetadata("/practiceareas", page.seoTitle, page.seoDescription);

export default function PracticeAreas() {
  return (
    <>
      <PageBanner image={page.banner} position="top" />

      <section className="py-[50px] md:px-10 md:pb-[30px] md:pt-20">
        <div className="mx-auto page-width px-[15px] md:px-[30px]">
          <Heading className="mb-2 md:mt-2">{page.title}</Heading>
          <Rule />
          <p className="mb-2 mt-2 py-[2px] text-center text-[15px] font-light md:text-lg">
            <Rich text={page.intro} />
          </p>
        </div>
      </section>

      <section className="py-[15px] md:px-10 md:py-[30px]">
        <ul className="mx-auto page-width px-[15px] md:px-0">
          {page.areas.map((area) => (
            <li
              key={area.title}
              className="mb-[10px] border-b border-[#c0c0c0] last:border-b-0 md:my-5 md:pb-5"
            >
              <Link href={area.href} className="flex min-h-[100px] md:min-h-[195px]">
                <div
                  role="img"
                  aria-label={area.title}
                  style={{ backgroundImage: `url(${area.image})` }}
                  className="h-[100px] w-[33%] shrink-0 bg-cover bg-center md:h-[195px] md:w-[195px]"
                />
                <div className="pl-[7px] text-sm md:pl-[35px] md:pr-[15px] md:text-base">
                  <h3 className="font-playfair font-bold text-brand md:text-[26px] md:font-normal">
                    {area.title}
                  </h3>
                  <p className="md:mt-[17px]">{area.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
