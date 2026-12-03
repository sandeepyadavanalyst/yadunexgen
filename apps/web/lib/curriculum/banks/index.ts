import type { Bank } from "../build";
import { ENGLISH_6, ENGLISH_7, ENGLISH_8, ENGLISH_9, ENGLISH_10 } from "./english";
import { HINDI_6, HINDI_7, HINDI_8, HINDI_9, HINDI_10 } from "./hindi";
import { MATHS_6 } from "./maths-6";
import { MATHS_7 } from "./maths-7";
import { MATHS_8 } from "./maths-8";
import { MATHS_9 } from "./maths-9";
import { MATHS_10 } from "./maths-10";
import { SANSKRIT_8, SANSKRIT_67, SANSKRIT_910 } from "./sanskrit";
import { SCIENCE_6, SCIENCE_7, SCIENCE_8 } from "./science-middle";
import { SCIENCE_9, SCIENCE_10 } from "./science-secondary";
import { SKILL_BANKS } from "./skills";
import { SST_6, SST_7, SST_8 } from "./sst-middle";
import { SST_9, SST_10 } from "./sst-secondary";

/** Extra practice banks keyed by `${classNo}-${subject}`. */
export const BANKS: Record<string, Bank> = {
  "6-maths": MATHS_6,
  "7-maths": MATHS_7,
  "8-maths": MATHS_8,
  "9-maths": MATHS_9,
  "10-maths": MATHS_10,
  "6-science": SCIENCE_6,
  "7-science": SCIENCE_7,
  "8-science": SCIENCE_8,
  "9-science": SCIENCE_9,
  "10-science": SCIENCE_10,
  "6-sst": SST_6,
  "7-sst": SST_7,
  "8-sst": SST_8,
  "9-sst": SST_9,
  "10-sst": SST_10,
  "6-english": ENGLISH_6,
  "7-english": ENGLISH_7,
  "8-english": ENGLISH_8,
  "9-english": ENGLISH_9,
  "10-english": ENGLISH_10,
  "6-hindi": HINDI_6,
  "7-hindi": HINDI_7,
  "8-hindi": HINDI_8,
  "9-hindi": HINDI_9,
  "10-hindi": HINDI_10,
  "6-sanskrit": SANSKRIT_67,
  "7-sanskrit": SANSKRIT_67,
  "8-sanskrit": SANSKRIT_8,
  "9-sanskrit": SANSKRIT_910,
  "10-sanskrit": SANSKRIT_910,
  ...SKILL_BANKS,
};
