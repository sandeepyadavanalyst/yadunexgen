import type { Bank } from "../build";
import { TB_CBSE_ENGLISH } from "./cbse-english";
import { TB_CBSE_MATHS } from "./cbse-maths";
import { TB_CBSE_SCIENCE } from "./cbse-science";
import { TB_CBSE_SST } from "./cbse-sst";

/** Textbook exercise questions keyed by "<board>-<class>-<subject>", then chapter title. */
export const TEXTBOOK: Record<string, Bank> = { ...TB_CBSE_MATHS, ...TB_CBSE_SCIENCE, ...TB_CBSE_SST, ...TB_CBSE_ENGLISH };
