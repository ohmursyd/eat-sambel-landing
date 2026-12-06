import { Soup, Fish, Sprout, Flame, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  "sambal-nyet-original": Soup,
  "sambal-bilis": Fish,
  "sambal-petai": Sprout,
  "sambal-extra-pedas": Flame,
};

export function getProductIcon(slug: string): LucideIcon {
  return ICONS[slug] ?? Soup;
}
