/**
 * Layout components used by the MDX files in content/.
 * They are registered globally in mdx-components.tsx, so MDX files use them without imports.
 */
import Image from "next/image";
import PageBanner, { HeroPill } from "./PageBanner";
import type { NavHref } from "./site";

/* ---------- Hero ---------- */

type HeroProps = {
  current: NavHref;
  art: string;
  pill: string;
  /** "xl" is the larger home-page headline. */
  size?: "default" | "xl";
  /** "lg" is a larger, heavier lede (Thinking). */
  lede?: "default" | "lg";
  children: React.ReactNode;
};

/**
 * Page banner + hero. In MDX, write the headline as `# Heading` (wrap words in
 * **bold** to colour them cyan) and the lede as a normal paragraph.
 */
export function Hero({ current, art, pill, size = "default", lede = "default", children }: HeroProps) {
  const h1 =
    size === "xl"
      ? "[&_h1]:text-[clamp(46px,7vw,80px)] [&_h1]:leading-[1.08] [&_h1]:tracking-[-0.03em] [&_h1]:max-w-[17ch]"
      : "[&_h1]:text-[clamp(38px,5.4vw,64px)] [&_h1]:leading-[1.02] [&_h1]:tracking-[-0.02em] [&_h1]:max-w-[26ch]";
  const p =
    lede === "lg"
      ? "[&_p]:mt-5 [&_p]:max-w-[60ch] [&_p]:text-[19px] [&_p]:leading-[1.4] [&_p]:font-medium [&_p]:text-white/90 md:[&_p]:text-[23px]"
      : "[&_p]:mt-6 [&_p]:max-w-[72ch] [&_p]:text-[17px] [&_p]:text-white/80 md:[&_p]:text-[19px]";

  return (
    <PageBanner current={current} art={art}>
      <HeroPill>{pill}</HeroPill>
      <div
        className={`${h1} [&_h1]:mt-6 [&_h1]:font-bold [&_h1]:text-white [&_h1_strong]:font-bold [&_h1_strong]:text-cyan ${p}`}
      >
        {children}
      </div>
    </PageBanner>
  );
}

/* ---------- Profile hero (About) ---------- */

type ProfileHeroProps = {
  current: NavHref;
  art: string;
  pill: string;
  /** Square-ish portrait under public/, cropped to a circle. */
  photo: string;
  alt: string;
  children: React.ReactNode;
};

/** Banner with a circular headshot beside the pill, `# Name` and a one-line subtitle. */
export function ProfileHero({ current, art, pill, photo, alt, children }: ProfileHeroProps) {
  return (
    <PageBanner
      current={current}
      art={art}
      heroClassName="grid items-center gap-8 md:grid-cols-[260px_1fr] md:gap-12"
    >
      <Image
        src={photo}
        alt={alt}
        width={240}
        height={240}
        priority
        sizes="(min-width: 768px) 240px, 160px"
        className="size-40 rounded-full border-[3px] border-white/40 object-cover object-top md:size-60"
      />
      <div>
        <HeroPill>{pill}</HeroPill>
        <div className="[&_h1]:mt-5 [&_h1]:text-[clamp(38px,5vw,56px)] [&_h1]:leading-[1.08] [&_h1]:font-bold [&_h1]:tracking-[-0.02em] [&_h1]:text-white [&_p]:mt-2.5 [&_p]:text-[17px] [&_p]:text-white/80 md:[&_p]:text-[18.5px]">
          {children}
        </div>
      </div>
    </PageBanner>
  );
}

/* ---------- Section label ---------- */

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-xs font-medium tracking-[0.1em] text-seam uppercase ${className}`}>{children}</p>
  );
}

/* ---------- Timeline ---------- */

const DOT_TONE = {
  deep: "bg-deep",
  seam: "bg-seam",
  bright: "bg-bright",
  cyan: "bg-cyan",
} as const;

export function Timeline({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1180px] px-7 pt-[70px] pb-[30px]">
      <Eyebrow className="mb-3.5">{label}</Eyebrow>
      <h2 className="mb-11 text-[28px] font-bold tracking-[-0.01em] md:text-[32px]">{title}</h2>
      <div className="relative lg:pt-3.5">
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-[6.5px] w-[3px] bg-linear-to-b from-deep via-bright to-cyan lg:top-5 lg:right-0 lg:bottom-auto lg:left-0 lg:h-[3px] lg:w-auto lg:bg-linear-to-r"
        />
        <ol className="relative grid gap-7 lg:grid-cols-7 lg:gap-3">{children}</ol>
      </div>
    </section>
  );
}

export function Milestone({
  year,
  tone,
  lines,
}: {
  year: string;
  tone: keyof typeof DOT_TONE;
  lines: string[];
}) {
  return (
    <li className="relative flex flex-col items-start gap-1.5 pl-9 lg:gap-3.5 lg:pl-0">
      <span
        aria-hidden="true"
        className={`absolute top-1 left-0 size-4 rounded-full border-[3px] border-surface shadow-[0_0_0_3px_var(--color-line)] lg:static ${DOT_TONE[tone]}`}
      />
      <span className="text-base font-semibold">{year}</span>
      <span className="flex flex-col gap-0.5 text-[14.5px] leading-[1.4] text-muted">
        {lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </span>
    </li>
  );
}

/* ---------- Stats ---------- */

export function StatGrid({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto grid max-w-[1180px] gap-4 px-7 pt-14 pb-[70px] md:grid-cols-3">{children}</section>
  );
}

/** A card with either a big `value` (e.g. "40+") or a smaller `heading`. */
export function Stat({
  value,
  heading,
  children,
}: {
  value?: string;
  heading?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-[26px]">
      {value ? (
        <div className="text-[40px] leading-tight font-semibold">{value}</div>
      ) : (
        <div className="mt-1 text-[22px] font-bold">{heading}</div>
      )}
      <div className="mt-1.5 text-[15px] text-muted">{children}</div>
    </div>
  );
}

/* ---------- Divider ---------- */

export function SeamRule() {
  return <hr className="seam-rule mx-7" />;
}

/* ---------- Staggered feature rows ---------- */

export function Features({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto flex max-w-[1180px] flex-col gap-16 px-7 py-16 md:gap-24 md:py-20">
      {children}
    </section>
  );
}

type FeatureImage = {
  /** Image path under public/. */
  image: string;
  alt: string;
  width: number;
  height: number;
  /** Crop the image to this aspect ratio, e.g. "4/5". Uncropped if omitted. */
  crop?: string;
  /** Which part of the image to keep when cropping (CSS object-position), e.g. "50% 20%". */
  focus?: string;
};

type FeatureProps = (FeatureImage | { image?: undefined }) & {
  /** Put the image on the left and right-align the text (desktop only). */
  flip?: boolean;
  children: React.ReactNode;
};

const FEATURE_TEXT =
  "[&_h2]:mb-[18px] [&_h2]:text-[28px] [&_h2]:font-bold [&_h2]:tracking-[-0.01em] md:[&_h2]:text-[32px] [&_p]:text-[17px] [&_p]:text-muted [&_p+p]:mt-3.5 md:[&_p]:text-[17.5px] [&_blockquote]:mt-6 [&_blockquote]:border-l-[3px] [&_blockquote]:border-seam [&_blockquote]:pl-5 [&_blockquote_p]:text-[20px] [&_blockquote_p]:font-semibold [&_blockquote_p]:text-text md:[&_blockquote_p]:text-[22px]";

/**
 * Text + image row. In MDX, write a `## Heading` and paragraphs as children
 * (a `> quote` renders as a pull quote). Without an image the text runs alone.
 */
export function Feature(props: FeatureProps) {
  const { flip = false, children } = props;

  if (!props.image) {
    return <div className={`max-w-[760px] ${FEATURE_TEXT}`}>{children}</div>;
  }

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
      <div
        className={`${FEATURE_TEXT} ${
          flip
            ? "md:order-2 md:text-right md:[&_blockquote]:border-r-[3px] md:[&_blockquote]:border-l-0 md:[&_blockquote]:pr-5 md:[&_blockquote]:pl-0"
            : ""
        }`}
      >
        {children}
      </div>
      <div className={flip ? "md:order-1" : ""}>
        <Image
          src={props.image}
          alt={props.alt}
          width={props.width}
          height={props.height}
          sizes="(min-width: 1180px) 534px, (min-width: 768px) 45vw, 100vw"
          className="h-auto w-full rounded-[18px] border border-line object-cover"
          style={props.crop ? { aspectRatio: props.crop, objectPosition: props.focus ?? "50% 50%" } : undefined}
        />
      </div>
    </div>
  );
}

/* ---------- Intro paragraphs ---------- */

/** Larger body text in a narrow column, used under a hero. */
export function Intro({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-[900px] px-7 pt-14 [&_p]:text-[18px] [&_p]:leading-[1.6] [&_p]:text-text [&_p+p]:mt-[18px] md:[&_p]:text-[19px]">
      {children}
    </section>
  );
}

/* ---------- Companies ---------- */

/** Centred rows of company badges, five per row on desktop. */
export function CompanyGrid({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-[1180px] px-5 pt-10 pb-24 sm:px-7">
      <ul className="mx-auto flex max-w-[988px] flex-wrap items-start justify-center gap-x-6 gap-y-10 sm:gap-8">
        {children}
      </ul>
    </section>
  );
}

const STATUS = {
  Acquired: {
    badge: "bg-deep/10 text-deep",
    ring: "border-seam/40 bg-[radial-gradient(circle_at_32%_28%,rgb(255_255_255/0.5),rgb(22_112_200/0.16)_60%)]",
  },
  Merged: {
    badge: "bg-bright/15 text-seam",
    ring: "border-bright/50 bg-[radial-gradient(circle_at_32%_28%,rgb(255_255_255/0.55),rgb(26_141_232/0.2)_60%)]",
  },
  Active: {
    badge: "bg-cyan/25 text-deep",
    ring: "border-cyan/55 bg-[radial-gradient(circle_at_32%_28%,rgb(255_255_255/0.55),rgb(129_209_210/0.24)_60%)]",
  },
} as const;

type CompanyProps = {
  name: string;
  /** e.g. "Founder/CEO". Omit if there isn't one. */
  role?: string;
  years: string;
  status: keyof typeof STATUS;
  /** Logo path under public/. */
  logo: string;
  /** Company or successor website; the logo and name both link to it. */
  href?: string;
};

/** One company: circular logo badge with name, role and years, and status below. */
export function Company({ name, role, years, status, logo, href }: CompanyProps) {
  const logoBadge = (
    <div
      className={`flex size-[140px] items-center justify-center rounded-full border shadow-[0_14px_34px_rgb(5_37_140/0.14)] sm:size-[172px] ${STATUS[status].ring}`}
    >
      <div className="relative size-24 overflow-hidden rounded-full sm:size-[118px]">
        <Image src={logo} alt={`${name} logo`} fill sizes="118px" className="object-contain" />
      </div>
    </div>
  );

  return (
    <li className="flex w-[140px] flex-col items-center gap-4 text-center sm:w-[172px] sm:gap-[18px]">
      {href ? (
        // Same destination as the name link below, so keep it out of the tab order
        // and hide it from screen readers to avoid announcing the link twice.
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="rounded-full transition-transform duration-200 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          {logoBadge}
        </a>
      ) : (
        logoBadge
      )}
      <div>
        <h2 className="text-[17px] leading-snug font-semibold sm:text-lg">
          {href ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-text hover:text-bright">
              {name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            name
          )}
        </h2>
        <p className="mt-0.5 text-[13.5px] text-faint">
          {role ? `${role} · ` : null}
          <span className="whitespace-nowrap">{years}</span>
        </p>
        <span
          className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${STATUS[status].badge}`}
        >
          {status}
        </span>
      </div>
    </li>
  );
}

/* ---------- Thinking: essays, videos, subscribe ---------- */

const CARD = "overflow-hidden rounded-2xl border border-line bg-surface";
const CARD_LINK = "mt-3.5 inline-block text-[14.5px] font-semibold";

export function EssayGrid({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-[1180px] px-7 pt-14 pb-10">
      <ul className="grid gap-4 md:grid-cols-3">{children}</ul>
    </section>
  );
}

/** Essay card linking to Substack. Children are the subtitle. */
export function Essay({
  category,
  title,
  href,
  children,
}: {
  category: string;
  title: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li className={`${CARD} flex flex-col`}>
      <div aria-hidden="true" className="bg-brand-gradient h-1.5" />
      <div className="flex flex-1 flex-col p-6">
        <Eyebrow>{category}</Eyebrow>
        <h2 className="mt-3 text-lg leading-snug font-semibold">{title}</h2>
        <div className="mt-2 text-[15px] text-muted [&_p]:m-0">{children}</div>
        <a href={href} target="_blank" rel="noopener noreferrer" className={`${CARD_LINK} mt-auto pt-3.5`}>
          Read on Substack <span aria-hidden="true">→</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </li>
  );
}

/** Heading row plus a grid of video cards. */
export function VideoSection({
  label,
  title,
  channel,
  channelLabel,
  children,
}: {
  label: string;
  title: string;
  /** Plain link to the YouTube channel. */
  channel: string;
  channelLabel: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1180px] px-7 pt-4 pb-10">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>{label}</Eyebrow>
          <h2 className="mt-2 text-[26px] font-bold tracking-[-0.01em] md:text-[28px]">{title}</h2>
        </div>
        <a href={channel} target="_blank" rel="noopener noreferrer" className="text-[14.5px] font-semibold">
          {channelLabel} <span aria-hidden="true">→</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">{children}</ul>
    </section>
  );
}

/** YouTube video card. Embeds via youtube-nocookie.com and links to the video on YouTube. */
export function Video({ id, title, label }: { id: string; title: string; label: string }) {
  return (
    <li className={CARD}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="block aspect-video w-full border-0 bg-deep"
      />
      <div className="p-6">
        <Eyebrow>{label}</Eyebrow>
        <h3 className="mt-3 text-lg leading-snug font-semibold">{title}</h3>
        <a
          href={`https://www.youtube.com/watch?v=${id}`}
          target="_blank"
          rel="noopener noreferrer"
          className={CARD_LINK}
        >
          Watch on YouTube <span aria-hidden="true">→</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </li>
  );
}

/** Wide call-to-action card with a gradient button. Children are the supporting line. */
export function SubscribeCard({
  title,
  href,
  button,
  placement = "end",
  children,
}: {
  title: string;
  href: string;
  button: string;
  /** "end" closes a page; "start" opens the content area right under the hero. */
  placement?: "start" | "end";
  children: React.ReactNode;
}) {
  return (
    <section
      className={`mx-auto max-w-[1180px] px-7 ${placement === "start" ? "pt-14 pb-10" : "pt-5 pb-[90px]"}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-surface p-7 md:p-9">
        <div>
          <h2 className="text-xl font-semibold">{title}</h2>
          <div className="mt-1 text-[15px] text-muted [&_p]:m-0">{children}</div>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand-gradient rounded-[10px] px-[26px] py-[13px] text-[15px] font-semibold whitespace-nowrap text-white hover:text-white hover:opacity-90"
        >
          {button}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}

/* ---------- Link card (Connect) ---------- */

/** Slim card with a prompt on the left and an outline button on the right. */
export function LinkCard({ prompt, href, button }: { prompt: string; href: string; button: string }) {
  return (
    <section className="mx-auto max-w-[1180px] px-7 pb-[90px]">
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-line bg-surface p-7">
        <p className="text-base text-muted">{prompt}</p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-[10px] border border-line px-[22px] py-3 text-base font-semibold text-text hover:border-bright hover:text-deep"
        >
          {button}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
