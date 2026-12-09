import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { esamSchema, type Esam } from "./esam.js";
import { scte35SpliceInsertSchema, type Scte35SpliceInsert } from "./scte35-splice-insert.js";
import { scte35TimeSignalAposSchema, type Scte35TimeSignalApos } from "./scte35-time-signal-apos.js";

export type AvailSettings = {
  esam?: Esam;
  scte35SpliceInsert?: Scte35SpliceInsert;
  scte35TimeSignalApos?: Scte35TimeSignalApos;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availSettingsSchema: Schema<AvailSettings> = s.object<AvailSettings>(
  {
    esam: s.optional(s.lazy(() => esamSchema)),
    scte35SpliceInsert: s.optional(s.lazy(() => scte35SpliceInsertSchema)),
    scte35TimeSignalApos: s.optional(s.lazy(() => scte35TimeSignalAposSchema)),
    _keysMap: {
      esam: "Esam",
      scte35SpliceInsert: "Scte35SpliceInsert",
      scte35TimeSignalApos: "Scte35TimeSignalApos",
    },
  },
  { additionalProperties: s.json() },
);
