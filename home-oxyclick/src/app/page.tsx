import Countdown from "@/components/Countdown";
import NewsletterForm from "@/components/NewsletterForm";
import Rich from "@/components/Rich";
import TestimonialSlider from "@/components/TestimonialSlider";
import { content } from "@/content";

const { site, home } = content;

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-black px-[59px] pb-10 pt-8 md:px-10 lg:pb-[156px] lg:pt-[111px]">
        <div className="mx-auto max-w-[1200px] lg:pl-[93px]">
          <h1 className="max-w-[600px] font-rubik text-[40px] font-normal leading-[1.5] text-white md:text-[44px] lg:font-poppins lg:text-[55px]">
            <Rich text={home.hero.title} accent="text-brand" />
          </h1>
          <div className="mt-[81px] flex justify-center md:justify-start lg:mt-[78px]">
            <a
              href={site.signUpUrl}
              className="flex h-[54px] w-[199px] items-center justify-center rounded-[10px] border-2 border-brand font-poppins text-sm font-bold text-white lg:text-base transition-colors duration-200 hover:border-white hover:bg-brand"
            >
              {home.hero.button}
            </a>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white px-9 pb-[87px] pt-[45px] md:px-10 lg:pb-[67px] lg:pt-[63px]">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center font-rubik text-[32px] font-bold text-black md:text-[35px]">
            <Rich text={home.intro.title} accent="text-brand" />
          </h2>
          <div className="mt-[26px] space-y-[30px] lg:mt-3 font-poppins text-base leading-[1.5] text-body md:text-xl">
            {home.intro.paragraphs.map((paragraph, i) => (
              <p key={i}>
                <Rich text={paragraph} />
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-black px-4 pt-14 lg:pt-0">
        <h2 className="text-center font-poppins text-[22px] font-bold text-white lg:hidden">
          <Rich text={home.testimonials.title} accent="text-brand" />
        </h2>
        <TestimonialSlider />
      </section>

      {/* Numbers */}
      <section className="bg-black px-4 pb-[66px] pt-[76px] md:px-10 lg:pb-[100px]">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="text-center font-rubik text-[22px] font-medium text-white md:text-[35px]">
            <Rich text={home.numbers.title} accent="text-brand" />
          </h2>
          <dl className="mt-9 grid grid-cols-2 gap-y-[22px] md:grid-cols-4 lg:mt-[61px]">
            {home.numbers.items.map((stat, i) => (
              <div key={i} className="flex flex-col-reverse text-center">
                <dt className="mt-2 font-poppins text-[13px] font-bold leading-6 text-brand md:text-base">
                  {stat.label}
                </dt>
                <dd className="font-poppins text-[46px] font-bold leading-[1.35] text-white md:text-[48px] lg:text-[60px]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Meet us (tablet and phone only, as on the current site) */}
      <section className="bg-[#f2f2f2] px-6 pb-[17px] pt-12 text-center lg:hidden">
        <h2 className="font-poppins text-[30px] font-bold text-black">
          <Rich text={home.meet.title} accent="text-brand" />
        </h2>
        <div className="mt-[5px] space-y-8 font-poppins text-base font-medium leading-8 text-[#464646]">
          {home.meet.paragraphs.map((paragraph, i) => (
            <p key={i}>
              <Rich text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      {/* Events, one section each with its own countdown. The list may be empty. */}
      {home.events.items.map((event, i) => (
        <section
          key={i}
          className="bg-parallax relative border border-brand bg-cover bg-center px-4 pb-[82px] pt-10 text-center md:px-10 lg:pb-[138px] lg:pt-[108px]"
          style={{ backgroundImage: `url(${event.background})` }}
        >
          <div aria-hidden className="absolute inset-0 bg-black/20 lg:bg-black/50" />
          <div className="relative">
            <h2 className="font-poppins font-bold text-white">
              <span className="block text-2xl leading-[1.5] lg:text-[50px]">
                <Rich text={home.events.heading} accent="lg:text-[55px]" />
              </span>
              <span className="mt-[6px] block text-[40px] leading-[1.5] lg:mt-0 lg:text-[50px]">
                {event.name}
              </span>
            </h2>
            <p className="mt-3 font-poppins text-[19px] leading-[38px] text-white lg:mt-[5px] lg:text-2xl lg:leading-[48px]">
              {event.city}
              <em>
                , <strong>{event.country}</strong>
              </em>
            </p>
            <p className="font-poppins text-[19px] font-bold leading-[38px] text-white lg:text-2xl lg:leading-[48px]">
              {event.dates}
            </p>
            {event.countdownTo && (
              <div className="mt-[81px] lg:mt-[72px]">
                <Countdown to={event.countdownTo} />
              </div>
            )}
          </div>
        </section>
      ))}

      {/* Newsletter */}
      <section className="bg-night px-6 pb-[132px] pt-[84px] text-center md:px-10 lg:pb-[82px] lg:text-left">
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-rubik text-[22px] font-medium text-white lg:text-2xl">
            <Rich text={home.newsletter.title} />
          </h2>
          <p className="mt-[14px] font-poppins text-[15px] font-light italic leading-[30px] text-[#9b9a9a] lg:pl-[9px]">
            <Rich text={home.newsletter.text} />
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
