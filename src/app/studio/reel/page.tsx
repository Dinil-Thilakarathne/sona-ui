import { Reel } from "@/studio/reel/reel";

/**
 * The render target for the hero reel.
 *
 * Visit it to watch the cut play in real time; the renderer in
 * `scripts/render-reel.ts` loads the same route, freezes its clock and
 * photographs it frame by frame.
 */
export default function ReelPage() {
  return <Reel />;
}
