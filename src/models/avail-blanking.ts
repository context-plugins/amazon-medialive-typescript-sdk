import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputLocationSchema, type InputLocation } from "./input-location.js";
import {
  stateAwsElementalMediaLiveOperationsApiSchema,
  type StateAwsElementalMediaLiveOperationsApi,
} from "./state-aws-elemental-media-live-operations-api.js";

export type AvailBlanking = {
  availBlankingImage?: InputLocation;
  /**
   * When set to enabled, causes video, audio and captions to be blanked when insertion metadata is
   * added.
   */
  state?: StateAwsElementalMediaLiveOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const availBlankingSchema: Schema<AvailBlanking> = s.object<AvailBlanking>(
  {
    availBlankingImage: s.optional(s.lazy(() => inputLocationSchema)),
    state: s.optional(s.lazy(() => stateAwsElementalMediaLiveOperationsApiSchema)),
    _keysMap: {
      availBlankingImage: "AvailBlankingImage",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
