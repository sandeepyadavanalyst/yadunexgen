import type { LearnBank } from "../build";
import { LEARN_CBSE_10 } from "./cbse-10";
import { LEARN_MSBSHSE_10 } from "./msbshse-10";

/** Hand-written learn notes keyed by "<board>-<class>-<subject>", then chapter title. Other chapters get notes compiled from their questions. */
export const LEARN: Record<string, LearnBank> = { ...LEARN_CBSE_10, ...LEARN_MSBSHSE_10 };
