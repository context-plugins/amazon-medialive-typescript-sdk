import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  modeAwsElementalMediaLiveProdApiSchema,
  type ModeAwsElementalMediaLiveProdApi,
} from "./mode-aws-elemental-media-live-prod-api.js";

export type Scte35InputScheduleActionSettings = {
  /**
   * In fixed mode, enter the name of the input attachment that you want to use as a SCTE-35 input.
   * (Don't enter the ID of the input.)"
   */
  inputAttachmentNameReference?: string;
  /** Whether the SCTE-35 input should be the active input or a fixed input. */
  mode: ModeAwsElementalMediaLiveProdApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte35InputScheduleActionSettingsSchema: Schema<Scte35InputScheduleActionSettings> =
  s.object<Scte35InputScheduleActionSettings>(
    {
      inputAttachmentNameReference: s.optional(s.string()),
      mode: modeAwsElementalMediaLiveProdApiSchema,
      _keysMap: {
        inputAttachmentNameReference: "InputAttachmentNameReference",
        mode: "Mode",
      },
    },
    { additionalProperties: s.json() },
  );
