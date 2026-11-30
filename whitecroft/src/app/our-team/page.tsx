import type { Metadata } from "next";
import Image from "next/image";
import Rich from "@/components/Rich";
import { content } from "@/content";
import { pageMetadata } from "@/lib/metadata";
import { imageSize } from "@/lib/site";

const { team } = content;

export const metadata: Metadata = pageMetadata("/our-team", team.seoTitle, team.seoDescription);

export default function OurTeam() {
  return (
    <>
      <section className="bg-white pb-[15px] pt-10 md:px-10 md:pb-5 md:pt-20">
        <div className="mx-auto page-width px-[15px] md:px-0">
          <h2 className="mt-2 py-[2px] text-center font-playfair text-2xl text-[#050505] md:text-[35px]">
            {team.title}
          </h2>
          <p className="mx-auto mt-2 mb-2 max-w-[684px] py-[2px] md:max-lg:max-w-[min(684px,calc(100%-138px))] text-center text-[#585555]">
            <Rich text={team.intro} />
          </p>
        </div>
      </section>

      <section className="bg-white px-[15px] pb-[30px] md:px-0 md:py-[48.5px]">
        {team.members.map((member, i) => (
          <figure
            key={member.name}
            className={`mx-auto page-width p-1 md:p-0${i > 0 ? " mt-[30px]" : ""}`}
          >
            <Image
              src={member.image}
              alt={member.name}
              {...imageSize(member.image, { width: 1920, height: 2880 })}
              sizes="(min-width: 1025px) 336px, 235px"
              className="mx-auto aspect-square w-full object-contain object-top md:aspect-auto md:h-[503px]"
            />
            <figcaption className="bg-brand p-[15px] text-center">
              <span className="block font-playfair text-[21px] font-bold text-white md:text-[26px]">
                {member.name}
              </span>
              <span className="block text-sm text-[#333333]">{member.role}</span>
            </figcaption>
          </figure>
        ))}
      </section>
    </>
  );
}
