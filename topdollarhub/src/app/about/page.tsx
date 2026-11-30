import type { Metadata } from "next";
import Image from "next/image";
import Rich from "@/components/Rich";
import { content } from "@/content";
import { sharedOpenGraph } from "@/lib/site";

const { about } = content;

export const metadata: Metadata = {
  title: about.seoTitle,
  openGraph: { ...sharedOpenGraph, title: about.seoTitle, url: "/about" },
};

// How each known photo is laid out. The names, roles and photos themselves are
// content; a photo that is not listed here (a new upload, or an added team
// member) gets the fallback.
const photoSize: Record<string, { width: number; height: number }> = {
  "/images/team-alyona.png": { width: 423, height: 441 },
  "/images/team-valeriia.png": { width: 296, height: 298 },
  "/images/team-oleg.png": { width: 294, height: 276 },
};
const photoSizeFallback = { width: 347, height: 347 };

const team = about.team.map((member) => ({
  ...member,
  ...(photoSize[member.image] ?? photoSizeFallback),
}));

// Phones get their own team section: a different crop of each photo, plus Will.
type PhoneLayout = {
  width: number;
  height: number;
  item: string;
  imageClass: string;
  nameClass: string;
  roleClass: string;
};
const phoneLayout: Record<string, PhoneLayout> = {
  "/images/team-will.png": {
    width: 516,
    height: 546,
    item: "",
    imageClass: "h-[294px] w-[278px]",
    nameClass: "mt-[5px]",
    roleClass: "mt-[6px] font-poppins text-[15px] font-light leading-[30px]",
  },
  "/images/team-alyona-phone.png": {
    width: 346,
    height: 436,
    item: "mt-[26px]",
    imageClass: "h-[270px] w-[214px]",
    nameClass: "mt-[15px]",
    roleClass: "mt-[10px] font-rubik text-[15px] font-medium leading-[18px]",
  },
  "/images/team-valeriia-phone.png": {
    width: 317,
    height: 285,
    item: "mt-[33px]",
    imageClass: "h-[263px] w-[292px]",
    nameClass: "mt-[14px]",
    roleClass: "mt-[18px] font-rubik text-base font-medium leading-[19px]",
  },
  "/images/team-oleg-phone.png": {
    width: 281,
    height: 266,
    item: "mt-[30px]",
    imageClass: "h-[297px] w-[314px]",
    nameClass: "mt-[14px]",
    roleClass: "mt-[14px] font-rubik text-base font-medium leading-8",
  },
};
const phoneLayoutFallback: PhoneLayout = {
  width: 280,
  height: 280,
  item: "mt-[30px]",
  imageClass: "h-[280px] w-[280px] object-cover",
  nameClass: "mt-[14px]",
  roleClass: "mt-[14px] font-rubik text-base font-medium leading-8",
};

const phoneTeam = about.phoneTeam.map((member, i) => {
  const layout = phoneLayout[member.image] ?? phoneLayoutFallback;
  // The first person sits directly under the heading, whoever it is.
  return { ...member, ...layout, item: i === 0 ? "" : layout.item || "mt-[30px]" };
});

export default function About() {
  return (
    <>
      <section className="bg-black pb-[60px] pt-[41px] md:px-10 md:py-16 lg:pb-[195px] lg:pt-[164px]">
        <div className="mx-auto grid max-w-[1200px] gap-[34px] md:gap-10 lg:grid-cols-[400px_1fr] lg:gap-[18px]">
          <h1 className="pl-[42px] font-rubik text-[22px] font-medium leading-[33px] text-white md:pl-0 md:text-2xl md:leading-[1.45] lg:mt-1">
            <Rich text={about.title} accent="text-brand" />
          </h1>
          <div>
            <Image
              src={about.image}
              alt={about.imageAlt}
              width={959}
              height={1280}
              priority
              className="mx-auto h-auto w-[251px] border-2 border-brand md:w-full md:max-w-[449px] lg:ml-auto lg:mr-0 xl:ml-[166px]"
            />
            <div className="mt-[37px] space-y-[35px] px-[46px] font-rubik text-sm leading-7 text-white md:mt-[44px] md:space-y-9 md:px-0 md:text-lg md:leading-9">
              {about.paragraphs.map((paragraph, i) => (
                <p key={i}>
                  <Rich text={paragraph} />
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team, phone version */}
      <section className="md:hidden">
        <h2 className="flex h-[85px] items-center justify-center bg-white pt-3 font-rubik text-[26px] font-bold text-[#0c0b0b]">
          <Rich text={about.phoneTeamTitle} />
        </h2>
        <ul className="bg-black pb-[52px] pt-[21px] text-center text-white">
          {phoneTeam.map((member, i) => (
            <li key={i} className={member.item}>
              <Image
                src={member.image}
                alt={`${member.name}, ${member.role}`}
                width={member.width}
                height={member.height}
                className={`mx-auto rounded-[25%] ${member.imageClass}`}
              />
              <p
                className={`font-rubik text-xl font-medium leading-6 ${member.nameClass}`}
              >
                {member.name}
              </p>
              <p className={member.roleClass}>{member.role}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Team, tablet and desktop version */}
      <section className="hidden bg-white px-5 pb-[126px] pt-[47px] md:block">
        <h2 className="text-center font-poppins text-[50px] font-bold leading-[75px] text-ink">
          <Rich text={about.teamTitle} accent="text-brand" />
        </h2>
        <ul className="mt-[61px] flex justify-center gap-[5px]">
          {team.map((member, i) => (
            <li key={i} className="w-[347px] text-center">
              <div className="mx-auto aspect-square w-full overflow-hidden rounded-b-full">
                <Image
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  width={member.width}
                  height={member.height}
                  className="h-full w-full object-contain object-bottom"
                />
              </div>
              <p className="mt-[15px] font-source text-2xl font-bold leading-[1.3] text-ink">
                {member.name}
              </p>
              <p className="font-poppins text-base font-light text-ink">
                {member.role}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
