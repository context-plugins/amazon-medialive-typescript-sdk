import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { audioDolbyEDecodeSchema, type AudioDolbyEDecode } from "./audio-dolby-edecode.js";
import { audioPreMixerSettingsSchema, type AudioPreMixerSettings } from "./audio-pre-mixer-settings.js";

export type AudioPid = {
  dolbyEDecode?: AudioDolbyEDecode;
  /** PID value from within a source. */
  pid: number;
  premixSettings?: AudioPreMixerSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const audioPidSchema: Schema<AudioPid> = s.object<AudioPid>(
  {
    dolbyEDecode: s.optional(s.lazy(() => audioDolbyEDecodeSchema)),
    pid: s.int(),
    premixSettings: s.optional(s.lazy(() => audioPreMixerSettingsSchema)),
    _keysMap: {
      dolbyEDecode: "DolbyEDecode",
      pid: "Pid",
      premixSettings: "PremixSettings",
    },
  },
  { additionalProperties: s.json() },
);
