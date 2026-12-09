import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AncillarySourceSettings = {
  /**
   * Specifies the number (1 to 4) of the captions channel you want to extract from the ancillary
   * captions. If you plan to convert the ancillary captions to another format, complete this field.
   * If you plan to choose Embedded as the captions destination in the output (to pass through all
   * the channels in the ancillary captions), leave this field blank because MediaLive ignores the
   * field.
   */
  sourceAncillaryChannelNumber?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ancillarySourceSettingsSchema: Schema<AncillarySourceSettings> =
  s.object<AncillarySourceSettings>(
    {
      sourceAncillaryChannelNumber: s.optional(s.int()),
      _keysMap: {
        sourceAncillaryChannelNumber: "SourceAncillaryChannelNumber",
      },
    },
    { additionalProperties: s.json() },
  );
