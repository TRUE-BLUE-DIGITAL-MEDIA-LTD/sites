import type { Metadata } from "next";
import Link from "next/link";
import DocumentList from "@/components/DocumentList";
import PageBanner from "@/components/PageBanner";
import { Heading, Rule } from "@/components/SectionHeading";
import Rich from "@/components/Rich";
import { content } from "@/content";
import { pageMetadata } from "@/lib/metadata";

const page = content.documentLibrary;

export const metadata: Metadata = pageMetadata(
  "/legal-document-library",
  page.seoTitle,
  page.seoDescription,
);

export default function DocumentLibrary() {
  return (
    <>
      <PageBanner image={page.banner} />
      <section className="py-[50px] md:px-10 md:py-20">
        <div className="mx-auto page-width px-[15px] md:px-[30px]">
          <Heading align="left" className="mb-2 md:mt-2">
            {page.title}
          </Heading>
          <Rule align="left" />
          <p className="mt-2 py-[2px] font-light max-md:mb-2 md:mt-[10px] md:text-lg">
            <Rich text={page.intro} />
            <br />
            <br />
            <Rich text={page.adviceBeforeLink} />{" "}
            <Link href={page.adviceLinkHref} className="font-bold text-ink">
              {page.adviceLinkLabel}
            </Link>{" "}
            <Rich text={page.adviceAfterLink} />
          </p>
        </div>
      </section>
      <DocumentList />
    </>
  );
}
