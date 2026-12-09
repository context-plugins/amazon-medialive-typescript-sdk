import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  certificateModeRtmpOutputSettingsSchema,
  type CertificateModeRtmpOutputSettings,
} from "./certificate-mode-rtmp-output-settings.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";

export type RtmpOutputSettings = {
  /**
   * If set to verifyAuthenticity, verify the tls certificate chain to a trusted Certificate
   * Authority (CA). This will cause rtmps outputs with self-signed certificates to fail.
   */
  certificateMode?: CertificateModeRtmpOutputSettings;
  /**
   * Number of seconds to wait before retrying a connection to the Flash Media server if the
   * connection is lost.
   */
  connectionRetryInterval?: number;
  destination: OutputLocationRef;
  /** Number of retry attempts. */
  numRetries?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rtmpOutputSettingsSchema: Schema<RtmpOutputSettings> = s.object<RtmpOutputSettings>(
  {
    certificateMode: s.optional(s.lazy(() => certificateModeRtmpOutputSettingsSchema)),
    connectionRetryInterval: s.optional(s.int()),
    destination: outputLocationRefSchema,
    numRetries: s.optional(s.int()),
    _keysMap: {
      certificateMode: "CertificateMode",
      connectionRetryInterval: "ConnectionRetryInterval",
      destination: "Destination",
      numRetries: "NumRetries",
    },
  },
  { additionalProperties: s.json() },
);
