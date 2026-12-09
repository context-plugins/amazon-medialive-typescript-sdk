import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fontSizeSchema, type FontSize } from "./font-size.js";
import { positionSchema, type Position } from "./position.js";

export type TimecodeBurninSettings = {
  /** Choose a timecode burn-in font size */
  fontSize: FontSize;
  /** Choose a timecode burn-in output position */
  position: Position;
  /** Create a timecode burn-in prefix (optional) */
  prefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timecodeBurninSettingsSchema: Schema<TimecodeBurninSettings> = s.object<TimecodeBurninSettings>(
  {
    fontSize: fontSizeSchema,
    position: positionSchema,
    prefix: s.optional(s.string()),
    _keysMap: {
      fontSize: "FontSize",
      position: "Position",
      prefix: "Prefix",
    },
  },
  { additionalProperties: s.json() },
);
