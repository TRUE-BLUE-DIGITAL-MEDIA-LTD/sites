import Link from "next/link";
import { content } from "@/content";

export default function Footer() {
  const { footer } = content.site;
  // Every legal item points at the single Terms & Conditions page, as on the
  // previous site.
  const { address, legal } = footer;
  return (
    <footer className="border border-brand bg-white px-4 pb-[50px] pt-3 md:mt-[30px] font-poppins text-xs leading-6 text-body md:px-10 md:pb-20 md:text-[15px] md:leading-[30px]">
      <div className="mx-auto max-w-[1200px]">
        <p className="font-bold">{footer.officeTitle}</p>
        <address className="not-italic">
          {address.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </address>
        <p className="mt-[10px] font-light md:text-base md:leading-8">
          © {new Date().getFullYear()}{" "}
          <em>{footer.copyright}</em>
        </p>
        <p className="mt-[10px]">
          {footer.craftedByText}{" "}
          <a
            href={footer.craftedByUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#939393] underline"
          >
            {footer.craftedByName}
          </a>
        </p>
        <p className="mt-3 font-light md:mt-[14px]">
          {legal.map((item, i) => (
            <span key={i}>
              <Link
                href="/policy"
                className="text-[#939393] underline"
              >
                {item}
              </Link>
              {i < legal.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
