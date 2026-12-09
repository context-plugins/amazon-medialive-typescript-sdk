import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SdiSourceMappingUpdateRequest = {
  /**
   * A number that uniquely identifies the SDI card on the node hardware. For information about how
   * physical cards are identified on your node hardware, see the documentation for your node
   * hardware. The numbering always starts at 1.
   */
  cardNumber?: number;
  /**
   * A number that uniquely identifies a port on the card. This must be an SDI port (not a timecode
   * port, for example). For information about how ports are identified on physical cards, see the
   * documentation for your node hardware.
   */
  channelNumber?: number;
  /** The ID of a SDI source streaming on the given SDI capture card port. */
  sdiSource?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sdiSourceMappingUpdateRequestSchema: Schema<SdiSourceMappingUpdateRequest> =
  s.object<SdiSourceMappingUpdateRequest>(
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
