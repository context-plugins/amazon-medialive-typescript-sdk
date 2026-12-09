import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveGroupSettingsSchema, type ArchiveGroupSettings } from "./archive-group-settings.js";
import { cmafIngestGroupSettingsSchema, type CmafIngestGroupSettings } from "./cmaf-ingest-group-settings.js";
import {
  frameCaptureGroupSettingsSchema,
  type FrameCaptureGroupSettings,
} from "./frame-capture-group-settings.js";
import { hlsGroupSettingsSchema, type HlsGroupSettings } from "./hls-group-settings.js";
import {
  mediaConnectRouterGroupSettingsSchema,
  type MediaConnectRouterGroupSettings,
} from "./media-connect-router-group-settings.js";
import {
  mediaPackageGroupSettingsSchema,
  type MediaPackageGroupSettings,
} from "./media-package-group-settings.js";
import { msSmoothGroupSettingsSchema, type MsSmoothGroupSettings } from "./ms-smooth-group-settings.js";
import { rtmpGroupSettingsSchema, type RtmpGroupSettings } from "./rtmp-group-settings.js";
import { srtGroupSettingsSchema, type SrtGroupSettings } from "./srt-group-settings.js";
import { udpGroupSettingsSchema, type UdpGroupSettings } from "./udp-group-settings.js";

export type OutputGroupSettings = {
  archiveGroupSettings?: ArchiveGroupSettings;
  frameCaptureGroupSettings?: FrameCaptureGroupSettings;
  hlsGroupSettings?: HlsGroupSettings;
  mediaPackageGroupSettings?: MediaPackageGroupSettings;
  msSmoothGroupSettings?: MsSmoothGroupSettings;
  multiplexGroupSettings?: Record<string, unknown>;
  rtmpGroupSettings?: RtmpGroupSettings;
  udpGroupSettings?: UdpGroupSettings;
  cmafIngestGroupSettings?: CmafIngestGroupSettings;
  srtGroupSettings?: SrtGroupSettings;
  mediaConnectRouterGroupSettings?: MediaConnectRouterGroupSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputGroupSettingsSchema: Schema<OutputGroupSettings> = s.object<OutputGroupSettings>(
  {
    archiveGroupSettings: s.optional(s.lazy(() => archiveGroupSettingsSchema)),
    frameCaptureGroupSettings: s.optional(s.lazy(() => frameCaptureGroupSettingsSchema)),
    hlsGroupSettings: s.optional(s.lazy(() => hlsGroupSettingsSchema)),
    mediaPackageGroupSettings: s.optional(s.lazy(() => mediaPackageGroupSettingsSchema)),
    msSmoothGroupSettings: s.optional(s.lazy(() => msSmoothGroupSettingsSchema)),
    multiplexGroupSettings: s.optional(s.record(s.string(), s.unknown())),
    rtmpGroupSettings: s.optional(s.lazy(() => rtmpGroupSettingsSchema)),
    udpGroupSettings: s.optional(s.lazy(() => udpGroupSettingsSchema)),
    cmafIngestGroupSettings: s.optional(s.lazy(() => cmafIngestGroupSettingsSchema)),
    srtGroupSettings: s.optional(s.lazy(() => srtGroupSettingsSchema)),
    mediaConnectRouterGroupSettings: s.optional(s.lazy(() => mediaConnectRouterGroupSettingsSchema)),
    _keysMap: {
      archiveGroupSettings: "ArchiveGroupSettings",
      frameCaptureGroupSettings: "FrameCaptureGroupSettings",
      hlsGroupSettings: "HlsGroupSettings",
      mediaPackageGroupSettings: "MediaPackageGroupSettings",
      msSmoothGroupSettings: "MsSmoothGroupSettings",
      multiplexGroupSettings: "MultiplexGroupSettings",
      rtmpGroupSettings: "RtmpGroupSettings",
      udpGroupSettings: "UdpGroupSettings",
      cmafIngestGroupSettings: "CmafIngestGroupSettings",
      srtGroupSettings: "SrtGroupSettings",
      mediaConnectRouterGroupSettings: "MediaConnectRouterGroupSettings",
    },
  },
  { additionalProperties: s.json() },
);
