import type { MDXComponents } from "mdx/types";
import ContactForm from "@/components/ContactForm";
import {
  Company,
  CompanyGrid,
  Essay,
  EssayGrid,
  Eyebrow,
  Feature,
  Features,
  Hero,
  Intro,
  LinkCard,
  Milestone,
  ProfileHero,
  SeamRule,
  Stat,
  StatGrid,
  SubscribeCard,
  Timeline,
  Video,
  VideoSection,
} from "@/components/content";

const components = {
  ContactForm,
  Company,
  CompanyGrid,
  Essay,
  EssayGrid,
  Eyebrow,
  Feature,
  Features,
  Hero,
  Intro,
  LinkCard,
  Milestone,
  ProfileHero,
  SeamRule,
  Stat,
  StatGrid,
  SubscribeCard,
  Timeline,
  Video,
  VideoSection,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
