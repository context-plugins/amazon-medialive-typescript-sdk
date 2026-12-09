import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputDestinationSettings = {
  /** key used to extract the password from EC2 Parameter store */
  passwordParam?: string;
  /** Stream name for RTMP destinations (URLs of type rtmp://) */
  streamName?: string;
  /** A URL specifying a destination */
  url?: string;
  /** username for destination */
  username?: string;
  /** Specifies the source IP address for outbound multicast packets. */
  virtualSourceAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputDestinationSettingsSchema: Schema<OutputDestinationSettings> =
  s.object<OutputDestinationSettings>(
    {
      passwordParam: s.optional(s.string()),
      streamName: s.optional(s.string()),
      url: s.optional(s.string()),
      username: s.optional(s.string()),
      virtualSourceAddress: s.optional(s.string()),
      _keysMap: {
        passwordParam: "PasswordParam",
        streamName: "StreamName",
        url: "Url",
        username: "Username",
        virtualSourceAddress: "VirtualSourceAddress",
      },
    },
    { additionalProperties: s.json() },
  );
