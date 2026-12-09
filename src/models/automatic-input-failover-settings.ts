import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failoverConditionSchema, type FailoverCondition } from "./failover-condition.js";
import { inputPreferenceSchema, type InputPreference } from "./input-preference.js";

export type AutomaticInputFailoverSettings = {
  /**
   * This clear time defines the requirement a recovered input must meet to be considered healthy.
   * The input must have no failover conditions for this length of time. Enter a time in
   * milliseconds. This value is particularly important if the input_preference for the failover
   * pair is set to PRIMARY_INPUT_PREFERRED, because after this time, MediaLive will switch back to
   * the primary input.
   */
  errorClearTimeMsec?: number;
  /**
   * A list of failover conditions. If any of these conditions occur, MediaLive will perform a
   * failover to the other input.
   */
  failoverConditions?: FailoverCondition[];
  /**
   * Input preference when deciding which input to make active when a previously failed input has
   * recovered.
   */
  inputPreference?: InputPreference;
  /** The input ID of the secondary input in the automatic input failover pair. */
  secondaryInputId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const automaticInputFailoverSettingsSchema: Schema<AutomaticInputFailoverSettings> =
  s.object<AutomaticInputFailoverSettings>(
    {
      errorClearTimeMsec: s.optional(s.int()),
      failoverConditions: s.optional(s.array(s.lazy(() => failoverConditionSchema))),
      inputPreference: s.optional(s.lazy(() => inputPreferenceSchema)),
      secondaryInputId: s.string(),
      _keysMap: {
        errorClearTimeMsec: "ErrorClearTimeMsec",
        failoverConditions: "FailoverConditions",
        inputPreference: "InputPreference",
        secondaryInputId: "SecondaryInputId",
      },
    },
    { additionalProperties: s.json() },
  );
