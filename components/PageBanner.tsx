import Image from "next/image";
import Link from "next/link";
import { NAV_ITEMS, type NavHref } from "./site";

type PageBannerProps = {
  /** Nav item to mark as the current page. */
  current: NavHref;
  /** Decorative line art shown on the right of the banner, e.g. "/banner-art/home.svg". */
  art: string;
  children: React.ReactNode;
  /** Extra classes for the hero section (e.g. a grid layout on About). */
  heroClassName?: string;
};

/**
 * Gradient banner with the site header and the page hero.
 * Every page opens with one of these.
 */
export default function PageBanner({ current, art, children, heroClassName = "" }: PageBannerProps) {
  return (
    <div className="bg-brand-gradient relative overflow-hidden rounded-b-[36px]">
      {/* grid texture, sheen and inner highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.09)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.09)_1px,transparent_1px)] bg-size-[34px_34px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.16)_0%,rgb(255_255_255/0.02)_30%,transparent_55%,rgb(255_255_255/0.08)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 shadow-[inset_0_1px_0_rgb(255_255_255/0.25),inset_0_-40px_60px_rgb(255_255_255/0.05)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[90px] right-0 bottom-0 w-[42%] max-w-[560px] bg-cover bg-right bg-no-repeat opacity-50 mask-[linear-gradient(90deg,transparent_0%,#000_55%)] max-md:w-[70%] max-md:opacity-25"
        style={{ backgroundImage: `url(${art})` }}
      />

      <header className="relative mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-3.5 gap-y-4 px-7 py-[26px]">
        <Link href="/" className="flex items-center gap-3 text-white hover:text-white">
          <Image src="/brand/rs-mark.svg" alt="" width={46} height={46} priority />
          <span className="text-[21px] font-bold">Robert Schulte</span>
        </Link>
        <nav
          aria-label="Main"
          className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 text-base md:ml-auto md:w-auto md:gap-x-7 md:text-[17.5px]"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = item.href === current;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? "page" : undefined}
                className={
                  isCurrent
                    ? "shrink-0 font-semibold text-white hover:text-white"
                    : "shrink-0 text-white/70 hover:text-white"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <section
        className={`relative mx-auto box-border max-w-[1180px] px-7 pt-8 pb-14 md:min-h-[352px] md:pt-12 md:pb-16 ${heroClassName}`}
      >
        {children}
      </section>
    </div>
  );
}

/** Small uppercase pill with a pulsing cyan dot, used above each hero headline. */
export function HeroPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/35 px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-white uppercase">
      <span aria-hidden="true" className="animate-pulse-dot size-[7px] rounded-full bg-cyan" />
      {children}
    </span>
  );
}
