import type { Metadata } from "next";
import Image from "next/image";
import Rich from "@/components/Rich";
import { content } from "@/content";

const { about } = content;

export const metadata: Metadata = {
  title: about.seoTitle,
  openGraph: { title: about.seoTitle, url: "/about" },
};

// How each team photo sits in its circle. A photo that is not listed here
// (one uploaded from the dashboard) is centred and fills the circle.
const photoLayout: Record<string, { width: number; height: number; fit: string }> = {
  "/images/team-will.jpg": {
    width: 1920,
    height: 2276,
    fit: "object-contain object-bottom",
  },
  "/images/team-developer.png": {
    width: 324,
    height: 348,
    fit: "object-contain object-center",
  },
};
const defaultPhotoLayout = { width: 304, height: 304, fit: "object-cover object-center" };

export default function About() {
  return (
    <>
      <section className="bg-black px-6 py-16 md:px-10 lg:pb-[100px] lg:pt-[110px]">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-[400px_1fr] lg:gap-[18px]">
          <h1 className="font-rubik text-2xl font-medium leading-[1.45] text-white">
            <Rich text={about.title} accent="text-brand" />
          </h1>
          <div className="space-y-[27px] font-rubik text-lg leading-[1.5] text-white">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i}>
                <Rich text={paragraph} />
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Team (hidden on phones, as on the current site) */}
      <section className="hidden bg-white px-5 pb-[124px] pt-[52px] md:block">
        <h2 className="text-center font-poppins text-[50px] font-bold leading-[75px] text-ink">
          <Rich text={about.teamTitle} accent="text-brand" />
        </h2>
        <ul className="mt-[59px] flex justify-center gap-1">
          {about.team.map((member, i) => {
            const layout = photoLayout[member.image] ?? defaultPhotoLayout;
            return (
              <li key={i} className="w-[304px] text-center">
                <div className="h-[304px] w-[304px] overflow-hidden rounded-b-full">
                  <Image
                    src={member.image}
                    alt={`${member.name}, ${member.role}`}
                    width={layout.width}
                    height={layout.height}
                    className={`h-full w-full ${layout.fit}`}
                  />
                </div>
                <p className="mt-[19px] font-source text-2xl font-bold leading-[1.3] text-ink">
                  {member.name}
                </p>
                <p className="font-poppins text-base font-light text-ink">
                  {member.role}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
