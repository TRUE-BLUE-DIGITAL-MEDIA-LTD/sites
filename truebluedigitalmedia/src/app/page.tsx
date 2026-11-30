import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import Rich from "@/components/Rich";
import { content } from "@/content";
import { imagePosition } from "@/lib/site";

const { hero, services, values } = content.home;

export default function Home() {
  return (
    <>
      {/* Hero: the blue panel hangs over the bottom edge of the photo. */}
      <HeroSection>
        <div className="mx-auto max-w-[960px] wide:max-w-[1200px]">
          <div className="mx-auto max-w-[372px] rounded-[25px] bg-brand px-5 pb-[30px] pt-[21px] md:mx-0 md:min-h-[270px] md:w-[500px] md:max-w-full md:pb-[26px] md:pl-[59px] md:pr-0 md:pt-[19px]">
            <h1 className="text-lg font-semibold leading-9 text-white md:max-w-[382px] md:text-xl md:leading-10">
              <Rich text={hero.title} accent="font-bold" />
            </h1>
            <Link
              href="/contact#ContactForm"
              className="mx-auto mt-3 flex h-[50px] w-[243px] items-center justify-center rounded-[50px] border-2 border-black bg-white text-base text-black md:mx-0 md:mt-[10px] md:h-[55px] md:w-[203px]"
            >
              <Rich text={hero.button} />
            </Link>
          </div>
        </div>
      </HeroSection>

      {/* Intro */}
      <section className="px-[15px] pb-6 pt-[37px] md:px-10 md:pb-10 md:pt-[107px]">
        <div className="mx-auto grid max-w-[960px] wide:max-w-[1200px] gap-5 text-[15px] font-light leading-[30px] text-black md:grid-cols-2 md:gap-0">
          <p className="md:pr-[15px] desk:pr-[30px]">
            <Rich text={content.home.introLeft} />
          </p>
          <p className="md:pl-[15px] md:pr-[15px]">
            <Rich text={content.home.introRight} />
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="px-[19px] pb-[34px] pt-[30px] md:pb-[105px] md:pl-[23px] md:pr-5">
        <ul className="mx-auto grid max-w-[1160px] gap-1 md:max-w-[920px] wide:max-w-[1160px] md:grid-cols-4 md:gap-5">
          {services.map((card, i) => (
            <li key={i}>
              <div
                role="img"
                aria-label={card.title}
                className="aspect-square w-full bg-cover bg-no-repeat"
                style={{
                  backgroundImage: `url(${card.image})`,
                  backgroundPosition: imagePosition(card.image),
                }}
              />
              <div className="py-[15px]">
                <h2 className="text-lg font-bold leading-[27px] text-brand desk:text-[22px] desk:leading-[33px]">
                  <Rich text={card.title} />
                </h2>
                <p className="text-sm font-light leading-[21px] text-black md:text-[15px] md:leading-[22.5px]">
                  <Rich text={card.text} />
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Values */}
      <section className="px-[15px] pb-[50px] md:px-10 md:pb-[100px]">
        <div className="mx-auto grid max-w-[960px] wide:max-w-[1200px] md:grid-cols-2">
          <div
            role="img"
            aria-label={values.imageDescription}
            className="h-[299px] bg-cover bg-center md:h-auto md:min-h-[643px] md:bg-bottom"
            style={{ backgroundImage: `url(${values.image})` }}
          />
          <div className="pt-[30px] md:pb-[60px] md:pl-[50px] md:pt-[45px]">
            <h2 className="text-xl font-semibold leading-[30px] text-brand md:text-[35px] md:leading-[52.5px]">
              <Rich text={values.title} />
            </h2>
            <p className="mt-3 text-[15px] font-light leading-[30px] text-black md:mt-[23px] md:text-justify desk:pr-3">
              <Rich text={values.text} />
            </p>
            <ul className="mx-auto mt-[6px] grid max-w-[342px] grid-cols-2 text-sm font-bold md:mx-0 md:mt-[25px] md:max-w-none md:text-[15px] leading-[30px] text-steel md:grid-cols-[53.6%_1fr]">
              {values.items.map((value, i) => (
                <li
                  key={i}
                  className="flex h-[66px] items-center px-[10px] md:h-[68.67px]"
                >
                  {`✓ ${value}`}
                </li>
              ))}
            </ul>
            <Link
              href="/contact#ContactForm"
              className="mx-auto mt-[27px] flex h-[49px] w-[259px] items-center justify-center rounded-[50px] border-2 border-brand bg-white text-base text-black transition-colors duration-200 hover:bg-brand hover:text-white md:mx-0 md:mt-6 md:h-[55px] md:w-[257px]"
            >
              <Rich text={values.button} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
