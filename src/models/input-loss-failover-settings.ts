import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputLossFailoverSettings = {
  /**
   * The amount of time (in milliseconds) that no input is detected. After that time, an input
   * failover will occur.
   */
  inputLossThresholdMsec?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputLossFailoverSettingsSchema: Schema<InputLossFailoverSettings> =
  s.object<InputLossFailoverSettings>(
    {
      inputLossThresholdMsec: s.optional(s.int()),
      _keysMap: {
        inputLossThresholdMsec: "InputLossThresholdMsec",
      },
    },
    { additionalProperties: s.json() },
  );
