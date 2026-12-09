import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const CaptionDashRole = {
  Alternate: "ALTERNATE",
  Caption: "CAPTION",
  Commentary: "COMMENTARY",
  Description: "DESCRIPTION",
  Dub: "DUB",
  Easyreader: "EASYREADER",
  Emergency: "EMERGENCY",
  ForcedSubtitle: "FORCED-SUBTITLE",
  Karaoke: "KARAOKE",
  Main: "MAIN",
  Metadata: "METADATA",
  Subtitle: "SUBTITLE",
  Supplementary: "SUPPLEMENTARY",
} as const;
export type CaptionDashRole = (typeof CaptionDashRole)[keyof typeof CaptionDashRole] | (string & {});

export const captionDashRoleSchema: EnumSchema<CaptionDashRole> = s.enumOf<CaptionDashRole>(CaptionDashRole);
