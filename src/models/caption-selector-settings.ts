import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ancillarySourceSettingsSchema, type AncillarySourceSettings } from "./ancillary-source-settings.js";
import { dvbSubSourceSettingsSchema, type DvbSubSourceSettings } from "./dvb-sub-source-settings.js";
import { embeddedSourceSettingsSchema, type EmbeddedSourceSettings } from "./embedded-source-settings.js";
import { scte20SourceSettingsSchema, type Scte20SourceSettings } from "./scte20-source-settings.js";
import { scte27SourceSettingsSchema, type Scte27SourceSettings } from "./scte27-source-settings.js";
import {
  smartSubtitleSourceSettingsSchema,
  type SmartSubtitleSourceSettings,
} from "./smart-subtitle-source-settings.js";
import { teletextSourceSettingsSchema, type TeletextSourceSettings } from "./teletext-source-settings.js";

export type CaptionSelectorSettings = {
  ancillarySourceSettings?: AncillarySourceSettings;
  aribSourceSettings?: Record<string, unknown>;
  dvbSubSourceSettings?: DvbSubSourceSettings;
  embeddedSourceSettings?: EmbeddedSourceSettings;
  scte20SourceSettings?: Scte20SourceSettings;
  scte27SourceSettings?: Scte27SourceSettings;
  teletextSourceSettings?: TeletextSourceSettings;
  smartSubtitleSourceSettings?: SmartSubtitleSourceSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionSelectorSettingsSchema: Schema<CaptionSelectorSettings> =
  s.object<CaptionSelectorSettings>(
    {
      ancillarySourceSettings: s.optional(s.lazy(() => ancillarySourceSettingsSchema)),
      aribSourceSettings: s.optional(s.record(s.string(), s.unknown())),
      dvbSubSourceSettings: s.optional(s.lazy(() => dvbSubSourceSettingsSchema)),
      embeddedSourceSettings: s.optional(s.lazy(() => embeddedSourceSettingsSchema)),
      scte20SourceSettings: s.optional(s.lazy(() => scte20SourceSettingsSchema)),
      scte27SourceSettings: s.optional(s.lazy(() => scte27SourceSettingsSchema)),
      teletextSourceSettings: s.optional(s.lazy(() => teletextSourceSettingsSchema)),
      smartSubtitleSourceSettings: s.optional(s.lazy(() => smartSubtitleSourceSettingsSchema)),
      _keysMap: {
        ancillarySourceSettings: "AncillarySourceSettings",
        aribSourceSettings: "AribSourceSettings",
        dvbSubSourceSettings: "DvbSubSourceSettings",
        embeddedSourceSettings: "EmbeddedSourceSettings",
        scte20SourceSettings: "Scte20SourceSettings",
        scte27SourceSettings: "Scte27SourceSettings",
        teletextSourceSettings: "TeletextSourceSettings",
        smartSubtitleSourceSettings: "SmartSubtitleSourceSettings",
      },
    },
    { additionalProperties: s.json() },
  );
