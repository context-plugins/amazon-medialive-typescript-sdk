import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SdiSourceMapping = {
  /** A number that uniquely identifies the SDI card on the node hardware. */
  cardNumber?: number;
  /** A number that uniquely identifies a port on the SDI card. */
  channelNumber?: number;
  /**
   * The ID of the SdiSource to associate with this port on this card. You can use the
   * ListSdiSources operation to discover all the IDs.
   */
  sdiSource?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sdiSourceMappingSchema: Schema<SdiSourceMapping> = s.object<SdiSourceMapping>(
  {
    cardNumber: s.optional(s.int()),
    channelNumber: s.optional(s.int()),
    sdiSource: s.optional(s.string()),
    _keysMap: {
      cardNumber: "CardNumber",
      channelNumber: "ChannelNumber",
      sdiSource: "SdiSource",
    },
  },
  { additionalProperties: s.json() },
);
