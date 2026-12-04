import { ogImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "E3 Scale Network";

export default function Image() {
  return ogImage("e3");
}
