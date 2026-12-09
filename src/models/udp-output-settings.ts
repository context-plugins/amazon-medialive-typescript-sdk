import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fecOutputSettingsSchema, type FecOutputSettings } from "./fec-output-settings.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";
import { udpContainerSettingsSchema, type UdpContainerSettings } from "./udp-container-settings.js";

export type UdpOutputSettings = {
  /**
   * UDP output buffering in milliseconds. Larger values increase latency through the transcoder but
   * simultaneously assist the transcoder in maintaining a constant, low-jitter UDP/RTP output while
   * accommodating clock recovery, input switching, input disruptions, picture reordering, etc.
   */
  bufferMsec?: number;
  containerSettings: UdpContainerSettings;
  destination: OutputLocationRef;
  fecOutputSettings?: FecOutputSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const udpOutputSettingsSchema: Schema<UdpOutputSettings> = s.object<UdpOutputSettings>(
  {
    bufferMsec: s.optional(s.int()),
    containerSettings: udpContainerSettingsSchema,
    destination: outputLocationRefSchema,
    fecOutputSettings: s.optional(s.lazy(() => fecOutputSettingsSchema)),
    _keysMap: {
      bufferMsec: "BufferMsec",
      containerSettings: "ContainerSettings",
      destination: "Destination",
      fecOutputSettings: "FecOutputSettings",
    },
  },
  { additionalProperties: s.json() },
);
