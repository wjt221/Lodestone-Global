import { ImageResponse } from "next/og";
import { BUSINESSES, type BusinessId } from "@/lib/businesses";
import { BOARD_TAGLINE } from "@/lib/site";

/** Social sharing card for each business: name, one line, accent rule. No photography. */
export const OG_SIZE = { width: 1200, height: 630 };

const LINE: Record<BusinessId, string> = {
  global: BOARD_TAGLINE,
  e3: "Build a more valuable business. Become a better owner.",
  capital: "Investing with the advantage of operating expertise.",
  lfa: "Your family's wealth. One dedicated investment office.",
};

export function ogImage(id: BusinessId) {
  const b = BUSINESSES[id];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#07192B", padding: "72px 80px", color: "#FFFFFF" }}>
        <div style={{ display: "flex", width: 96, height: 6, background: b.accentSoft }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, color: "#C9D6E2", letterSpacing: 1 }}>{b.name}</div>
          <div style={{ marginTop: 24, fontSize: 68, lineHeight: 1.08, maxWidth: 960, fontFamily: "serif" }}>{LINE[id]}</div>
        </div>
        <div style={{ fontSize: 26, color: "#C9D6E2" }}>{b.canonicalOrigin.replace("https://", "")}</div>
      </div>
    ),
    OG_SIZE,
  );
}
