// Every page file in content/ exports its own page metadata alongside the copy.
declare module "*.mdx" {
  export const metadata: import("next").Metadata;
}
