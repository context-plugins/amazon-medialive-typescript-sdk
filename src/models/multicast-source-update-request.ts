import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MulticastSourceUpdateRequest = {
  /** This represents the ip address of the device sending the multicast stream. */
  sourceIp?: string;
  /** This represents the customer's source URL where multicast stream is pulled from. */
  url: string;
  /** This represents the ip address of the device sending the secondary multicast stream. */
  secondarySourceIp?: string;
  /**
   * This represents the customer's secondary source URL where the redundant multicast stream (SMPTE
   * 2022-7) is pulled from.
   */
  secondaryUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multicastSourceUpdateRequestSchema: Schema<MulticastSourceUpdateRequest> =
  s.object<MulticastSourceUpdateRequest>(
    {
      sourceIp: s.optional(s.string()),
      url: s.string(),
      secondarySourceIp: s.optional(s.string()),
      secondaryUrl: s.optional(s.string()),
      _keysMap: {
        sourceIp: "SourceIp",
        url: "Url",
        secondarySourceIp: "SecondarySourceIp",
        secondaryUrl: "SecondaryUrl",
      },
    },
    { additionalProperties: s.json() },
  );
