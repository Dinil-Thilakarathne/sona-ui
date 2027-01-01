import { ImageResponse } from "next/og";
import {
  CARD_ALT,
  CARD_HEIGHT,
  CARD_WIDTH,
  RecapCard,
} from "@/components/recap/recap-card";
import { getSocialImageFonts } from "@/lib/social-image-fonts";

export const alt = CARD_ALT;
export const size = { width: CARD_WIDTH, height: CARD_HEIGHT };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  return new ImageResponse(<RecapCard />, {
    ...size,
    fonts: await getSocialImageFonts(),
  });
}
