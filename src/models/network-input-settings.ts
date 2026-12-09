import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hlsInputSettingsSchema, type HlsInputSettings } from "./hls-input-settings.js";
import { multicastInputSettingsSchema, type MulticastInputSettings } from "./multicast-input-settings.js";
import { serverValidationSchema, type ServerValidation } from "./server-validation.js";

export type NetworkInputSettings = {
  hlsInputSettings?: HlsInputSettings;
  /**
   * Check HTTPS server certificates. When set to checkCryptographyOnly, cryptography in the
   * certificate will be checked, but not the server's name. Certain subdomains (notably S3 buckets
   * that use dots in the bucket name) do not strictly match the corresponding certificate's
   * wildcard pattern and would otherwise cause the event to error. This setting is ignored for
   * protocols that do not use https.
   */
  serverValidation?: ServerValidation;
  multicastInputSettings?: MulticastInputSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInputSettingsSchema: Schema<NetworkInputSettings> = s.object<NetworkInputSettings>(
  {
    hlsInputSettings: s.optional(s.lazy(() => hlsInputSettingsSchema)),
    serverValidation: s.optional(s.lazy(() => serverValidationSchema)),
    multicastInputSettings: s.optional(s.lazy(() => multicastInputSettingsSchema)),
    _keysMap: {
      hlsInputSettings: "HlsInputSettings",
      serverValidation: "ServerValidation",
      multicastInputSettings: "MulticastInputSettings",
    },
  },
  { additionalProperties: s.json() },
);
