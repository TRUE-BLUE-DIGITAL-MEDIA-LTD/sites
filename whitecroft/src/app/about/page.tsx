import type { Metadata } from "next";
import Link from "next/link";
import DocumentList from "@/components/DocumentList";
import PageBanner from "@/components/PageBanner";
import { Heading, Rule } from "@/components/SectionHeading";
import Rich from "@/components/Rich";
import { content } from "@/content";
import { pageMetadata } from "@/lib/metadata";

const { about } = content;

export const metadata: Metadata = pageMetadata("/about", about.seoTitle, about.seoDescription);

// On the original site the About page shows the document library.
export default function About() {
  return (
    <>
      <PageBanner image={about.banner} position="top" />
      <section className="pb-[10px] pt-[30px] md:px-[30px] md:pb-[30px] md:pt-20">
        <div className="mx-auto grid page-width md:grid-cols-2">
          <div className="px-[15px] md:px-0">
            <Heading align="left" className="mb-2">
              {about.title}
            </Heading>
            <Rule align="left" />
            <p className="mt-2 mb-2 py-[2px] text-[15px] font-light md:mb-0 md:mt-[23px] md:max-w-[466px] md:text-lg">
              <Rich text={about.intro} />
            </p>
          </div>
          <div className="px-[15px] md:pl-[3%] md:pr-0">
            <p className="mt-2 mb-2 py-[2px] text-[15px] font-light md:mb-0 md:mt-[104px] md:text-lg">
              <Rich text={about.adviceBeforeLink} />{" "}
              <Link href={about.adviceLinkHref} className="text-ink">
                {about.adviceLinkLabel}
              </Link>{" "}
              <Rich text={about.adviceAfterLink} />
            </p>
          </div>
        </div>
      </section>
      <DocumentList />
    </>
  );
}
