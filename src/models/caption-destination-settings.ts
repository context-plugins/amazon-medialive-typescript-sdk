import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  burnInDestinationSettingsSchema,
  type BurnInDestinationSettings,
} from "./burn-in-destination-settings.js";
import {
  dvbSubDestinationSettingsSchema,
  type DvbSubDestinationSettings,
} from "./dvb-sub-destination-settings.js";
import {
  ebuTtDDestinationSettingsSchema,
  type EbuTtDDestinationSettings,
} from "./ebu-tt-ddestination-settings.js";
import {
  embeddedDestinationSettingsSchema,
  type EmbeddedDestinationSettings,
} from "./embedded-destination-settings.js";
import { ttmlDestinationSettingsSchema, type TtmlDestinationSettings } from "./ttml-destination-settings.js";
import {
  webvttDestinationSettingsSchema,
  type WebvttDestinationSettings,
} from "./webvtt-destination-settings.js";

export type CaptionDestinationSettings = {
  aribDestinationSettings?: Record<string, unknown>;
  burnInDestinationSettings?: BurnInDestinationSettings;
  dvbSubDestinationSettings?: DvbSubDestinationSettings;
  ebuTtDDestinationSettings?: EbuTtDDestinationSettings;
  embeddedDestinationSettings?: EmbeddedDestinationSettings;
  embeddedPlusScte20DestinationSettings?: Record<string, unknown>;
  rtmpCaptionInfoDestinationSettings?: Record<string, unknown>;
  scte20PlusEmbeddedDestinationSettings?: Record<string, unknown>;
  scte27DestinationSettings?: Record<string, unknown>;
  smpteTtDestinationSettings?: Record<string, unknown>;
  teletextDestinationSettings?: Record<string, unknown>;
  ttmlDestinationSettings?: TtmlDestinationSettings;
  webvttDestinationSettings?: WebvttDestinationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionDestinationSettingsSchema: Schema<CaptionDestinationSettings> =
  s.object<CaptionDestinationSettings>(
    {
      aribDestinationSettings: s.optional(s.record(s.string(), s.unknown())),
      burnInDestinationSettings: s.optional(s.lazy(() => burnInDestinationSettingsSchema)),
      dvbSubDestinationSettings: s.optional(s.lazy(() => dvbSubDestinationSettingsSchema)),
      ebuTtDDestinationSettings: s.optional(s.lazy(() => ebuTtDDestinationSettingsSchema)),
      embeddedDestinationSettings: s.optional(s.lazy(() => embeddedDestinationSettingsSchema)),
      embeddedPlusScte20DestinationSettings: s.optional(s.record(s.string(), s.unknown())),
      rtmpCaptionInfoDestinationSettings: s.optional(s.record(s.string(), s.unknown())),
      scte20PlusEmbeddedDestinationSettings: s.optional(s.record(s.string(), s.unknown())),
      scte27DestinationSettings: s.optional(s.record(s.string(), s.unknown())),
      smpteTtDestinationSettings: s.optional(s.record(s.string(), s.unknown())),
      teletextDestinationSettings: s.optional(s.record(s.string(), s.unknown())),
      ttmlDestinationSettings: s.optional(s.lazy(() => ttmlDestinationSettingsSchema)),
      webvttDestinationSettings: s.optional(s.lazy(() => webvttDestinationSettingsSchema)),
      _keysMap: {
        aribDestinationSettings: "AribDestinationSettings",
        burnInDestinationSettings: "BurnInDestinationSettings",
        dvbSubDestinationSettings: "DvbSubDestinationSettings",
        ebuTtDDestinationSettings: "EbuTtDDestinationSettings",
        embeddedDestinationSettings: "EmbeddedDestinationSettings",
        embeddedPlusScte20DestinationSettings: "EmbeddedPlusScte20DestinationSettings",
        rtmpCaptionInfoDestinationSettings: "RtmpCaptionInfoDestinationSettings",
        scte20PlusEmbeddedDestinationSettings: "Scte20PlusEmbeddedDestinationSettings",
        scte27DestinationSettings: "Scte27DestinationSettings",
        smpteTtDestinationSettings: "SmpteTtDestinationSettings",
        teletextDestinationSettings: "TeletextDestinationSettings",
        ttmlDestinationSettings: "TtmlDestinationSettings",
        webvttDestinationSettings: "WebvttDestinationSettings",
      },
    },
    { additionalProperties: s.json() },
  );
