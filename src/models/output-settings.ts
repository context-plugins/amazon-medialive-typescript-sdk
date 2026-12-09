import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveOutputSettingsSchema, type ArchiveOutputSettings } from "./archive-output-settings.js";
import {
  cmafIngestOutputSettingsSchema,
  type CmafIngestOutputSettings,
} from "./cmaf-ingest-output-settings.js";
import {
  frameCaptureOutputSettingsSchema,
  type FrameCaptureOutputSettings,
} from "./frame-capture-output-settings.js";
import { hlsOutputSettingsSchema, type HlsOutputSettings } from "./hls-output-settings.js";
import {
  mediaConnectRouterOutputSettingsSchema,
  type MediaConnectRouterOutputSettings,
} from "./media-connect-router-output-settings.js";
import {
  mediaPackageOutputSettingsSchema,
  type MediaPackageOutputSettings,
} from "./media-package-output-settings.js";
import { msSmoothOutputSettingsSchema, type MsSmoothOutputSettings } from "./ms-smooth-output-settings.js";
import { multiplexOutputSettingsSchema, type MultiplexOutputSettings } from "./multiplex-output-settings.js";
import { rtmpOutputSettingsSchema, type RtmpOutputSettings } from "./rtmp-output-settings.js";
import { srtOutputSettingsSchema, type SrtOutputSettings } from "./srt-output-settings.js";
import { udpOutputSettingsSchema, type UdpOutputSettings } from "./udp-output-settings.js";

export type OutputSettings = {
  archiveOutputSettings?: ArchiveOutputSettings;
  frameCaptureOutputSettings?: FrameCaptureOutputSettings;
  hlsOutputSettings?: HlsOutputSettings;
  mediaPackageOutputSettings?: MediaPackageOutputSettings;
  msSmoothOutputSettings?: MsSmoothOutputSettings;
  multiplexOutputSettings?: MultiplexOutputSettings;
  rtmpOutputSettings?: RtmpOutputSettings;
  udpOutputSettings?: UdpOutputSettings;
  cmafIngestOutputSettings?: CmafIngestOutputSettings;
  srtOutputSettings?: SrtOutputSettings;
  mediaConnectRouterOutputSettings?: MediaConnectRouterOutputSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputSettingsSchema: Schema<OutputSettings> = s.object<OutputSettings>(
  {
    archiveOutputSettings: s.optional(s.lazy(() => archiveOutputSettingsSchema)),
    frameCaptureOutputSettings: s.optional(s.lazy(() => frameCaptureOutputSettingsSchema)),
    hlsOutputSettings: s.optional(s.lazy(() => hlsOutputSettingsSchema)),
    mediaPackageOutputSettings: s.optional(s.lazy(() => mediaPackageOutputSettingsSchema)),
    msSmoothOutputSettings: s.optional(s.lazy(() => msSmoothOutputSettingsSchema)),
    multiplexOutputSettings: s.optional(s.lazy(() => multiplexOutputSettingsSchema)),
    rtmpOutputSettings: s.optional(s.lazy(() => rtmpOutputSettingsSchema)),
    udpOutputSettings: s.optional(s.lazy(() => udpOutputSettingsSchema)),
    cmafIngestOutputSettings: s.optional(s.lazy(() => cmafIngestOutputSettingsSchema)),
    srtOutputSettings: s.optional(s.lazy(() => srtOutputSettingsSchema)),
    mediaConnectRouterOutputSettings: s.optional(s.lazy(() => mediaConnectRouterOutputSettingsSchema)),
    _keysMap: {
      archiveOutputSettings: "ArchiveOutputSettings",
      frameCaptureOutputSettings: "FrameCaptureOutputSettings",
      hlsOutputSettings: "HlsOutputSettings",
      mediaPackageOutputSettings: "MediaPackageOutputSettings",
      msSmoothOutputSettings: "MsSmoothOutputSettings",
      multiplexOutputSettings: "MultiplexOutputSettings",
      rtmpOutputSettings: "RtmpOutputSettings",
      udpOutputSettings: "UdpOutputSettings",
      cmafIngestOutputSettings: "CmafIngestOutputSettings",
      srtOutputSettings: "SrtOutputSettings",
      mediaConnectRouterOutputSettings: "MediaConnectRouterOutputSettings",
    },
  },
  { additionalProperties: s.json() },
);
