import type { Syllabus } from "../types";
import { MH_ENGLISH } from "./english";
import { MH_HINDI } from "./hindi";
import { MH_MARATHI } from "./marathi";
import { MH_MATHS_6_7 } from "./maths-6-7";
import { MH_MATHS_8 } from "./maths-8";
import { MH_MATHS_9_10 } from "./maths-9-10";
import { MH_SCIENCE_6_7 } from "./science-6-7";
import { MH_SCIENCE_8 } from "./science-8";
import { MH_SCIENCE_9_10 } from "./science-9-10";
import { MH_SST_6_8 } from "./sst-6-8";
import { MH_SST_9_10 } from "./sst-9-10";

/** Maharashtra State Board (Balbharati) syllabi, Std 6–10. */
export const MSBSHSE: Syllabus[] = [
  ...MH_MATHS_6_7,
  MH_MATHS_8,
  ...MH_MATHS_9_10,
  ...MH_SCIENCE_6_7,
  MH_SCIENCE_8,
  ...MH_SCIENCE_9_10,
  ...MH_SST_6_8,
  ...MH_SST_9_10,
  ...MH_ENGLISH,
  ...MH_MARATHI,
  ...MH_HINDI,
];
