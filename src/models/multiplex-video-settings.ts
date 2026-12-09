import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  multiplexStatmuxVideoSettingsSchema,
  type MultiplexStatmuxVideoSettings,
} from "./multiplex-statmux-video-settings.js";

export type MultiplexVideoSettings = {
  /**
   * The constant bitrate configuration for the video encode. When this field is defined,
   * StatmuxSettings must be undefined.
   */
  constantBitrate?: number;
  statmuxSettings?: MultiplexStatmuxVideoSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexVideoSettingsSchema: Schema<MultiplexVideoSettings> = s.object<MultiplexVideoSettings>(
  {
    constantBitrate: s.optional(s.int()),
    statmuxSettings: s.optional(s.lazy(() => multiplexStatmuxVideoSettingsSchema)),
    _keysMap: {
      constantBitrate: "ConstantBitrate",
      statmuxSettings: "StatmuxSettings",
    },
  },
  { additionalProperties: s.json() },
);
