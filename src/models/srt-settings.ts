import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { srtCallerSourceSchema, type SrtCallerSource } from "./srt-caller-source.js";
import { srtListenerSettingsSchema, type SrtListenerSettings } from "./srt-listener-settings.js";

export type SrtSettings = {
  srtCallerSources?: SrtCallerSource[];
  srtListenerSettings?: SrtListenerSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtSettingsSchema: Schema<SrtSettings> = s.object<SrtSettings>(
  {
    srtCallerSources: s.optional(s.array(s.lazy(() => srtCallerSourceSchema))),
    srtListenerSettings: s.optional(s.lazy(() => srtListenerSettingsSchema)),
    _keysMap: {
      srtCallerSources: "SrtCallerSources",
      srtListenerSettings: "SrtListenerSettings",
    },
  },
  { additionalProperties: s.json() },
);
