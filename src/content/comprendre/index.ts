import { hub } from "./hub";
import { lila } from "./la-lila-derdeba";
import { instruments } from "./les-instruments";
import { mlouk } from "./les-mlouk-et-couleurs";
import { maalem } from "./le-maalem";
import { unesco } from "./patrimoine-unesco";
import type { GuidePage } from "./types";

export { hub, lila, instruments, mlouk, maalem, unesco };
export type { GuidePage } from "./types";

/** Sous-pages, dans l'ordre de lecture conseillé. */
export const guidePages: GuidePage[] = [lila, instruments, mlouk, maalem, unesco];

export function getGuidePage(path: string) {
  return [hub, ...guidePages].find((p) => p.path === path);
}
