import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AudioDashRole = {
  Alternate: "ALTERNATE",
  Commentary: "COMMENTARY",
  Description: "DESCRIPTION",
  Dub: "DUB",
  Emergency: "EMERGENCY",
  EnhancedAudioIntelligibility: "ENHANCED-AUDIO-INTELLIGIBILITY",
  Karaoke: "KARAOKE",
  Main: "MAIN",
  Supplementary: "SUPPLEMENTARY",
} as const;
export type AudioDashRole = (typeof AudioDashRole)[keyof typeof AudioDashRole] | (string & {});

export const audioDashRoleSchema: EnumSchema<AudioDashRole> = s.enumOf<AudioDashRole>(AudioDashRole);
