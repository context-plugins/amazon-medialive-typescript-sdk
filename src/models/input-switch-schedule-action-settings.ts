import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputClippingSettingsSchema, type InputClippingSettings } from "./input-clipping-settings.js";

export type InputSwitchScheduleActionSettings = {
  /**
   * The name of the input attachment (not the name of the input!) to switch to. The name is
   * specified in the channel configuration.
   */
  inputAttachmentNameReference: string;
  inputClippingSettings?: InputClippingSettings;
  /**
   * The value for the variable portion of the URL for the dynamic input, for this instance of the
   * input. Each time you use the same dynamic input in an input switch action, you can provide a
   * different value, in order to connect the input to a different content source.
   */
  urlPath?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputSwitchScheduleActionSettingsSchema: Schema<InputSwitchScheduleActionSettings> =
  s.object<InputSwitchScheduleActionSettings>(
    {
      inputAttachmentNameReference: s.string(),
      inputClippingSettings: s.optional(s.lazy(() => inputClippingSettingsSchema)),
      urlPath: s.optional(s.array(s.string())),
      _keysMap: {
        inputAttachmentNameReference: "InputAttachmentNameReference",
        inputClippingSettings: "InputClippingSettings",
        urlPath: "UrlPath",
      },
    },
    { additionalProperties: s.json() },
  );
