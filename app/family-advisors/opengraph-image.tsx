import { ogImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Lodestone Family Advisors";

export default function Image() {
  return ogImage("lfa");
}
