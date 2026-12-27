import { siteConfig, socialMedia, type SocialLink } from "@/data/portfolio";

export type ConnectKey = "site" | "linkedin" | "twitter" | "instagram" | "github";

export type ConnectDestination = {
  key: ConnectKey;
  label: string;
  hint: string;
  href: string;
};

function socialHref(platform: SocialLink["platform"]): string {
  const link = socialMedia.find((item) => item.platform === platform)?.link;
  if (!link) {
    throw new Error(`Missing ${platform} link in portfolio data`);
  }
  return link;
}

/** The address encoded in the QR. Scanning opens the chooser, not one network. */
export const connectUrl = `${siteConfig.url}/go`;

/** 9:19.5 artboard, the shape of a phone screen, so the saved image fills the display. */
export const connectCardSize = { width: 1080, height: 2340 } as const;

export const connectDestinations: readonly ConnectDestination[] = [
  {
    key: "site",
    label: "Website",
    hint: "harshsinha.dev",
    href: siteConfig.url,
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    hint: "harshsinha12",
    href: socialHref("linkedin"),
  },
  {
    key: "twitter",
    label: "Twitter",
    hint: "@sinhaharsh12",
    href: socialHref("twitter"),
  },
  {
    key: "instagram",
    label: "Instagram",
    hint: "harshsinha.12",
    href: socialHref("instagram"),
  },
  {
    key: "github",
    label: "GitHub",
    hint: "harshsinha-12",
    href: socialHref("github"),
  },
];

export function connectDestination(key: string | undefined): ConnectDestination | undefined {
  return connectDestinations.find((destination) => destination.key === key);
}
