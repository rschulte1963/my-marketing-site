import Image from "next/image";
import { LINKS } from "./site";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-[18px] px-7 py-8">
        <Image src="/brand/rs-mark.svg" alt="" width={26} height={26} />
        <span className="text-sm text-faint">Robert Schulte</span>
        <span className="ml-auto flex gap-5 text-[13px]">
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={LINKS.substack} target="_blank" rel="noopener noreferrer">
            Substack
          </a>
        </span>
      </div>
    </footer>
  );
}
