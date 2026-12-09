import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automaticInputFailoverSettingsSchema,
  type AutomaticInputFailoverSettings,
} from "./automatic-input-failover-settings.js";
import { inputSettingsSchema, type InputSettings } from "./input-settings.js";

export type InputAttachment = {
  automaticInputFailoverSettings?: AutomaticInputFailoverSettings;
  /**
   * User-specified name for the attachment. This is required if the user wants to use this input in
   * an input switch action.
   */
  inputAttachmentName?: string;
  /** The ID of the input */
  inputId?: string;
  inputSettings?: InputSettings;
  /**
   * Optional assignment of an input to a logical interface on the Node. Only applies to on premises
   * channels.
   */
  logicalInterfaceNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputAttachmentSchema: Schema<InputAttachment> = s.object<InputAttachment>(
  {
    automaticInputFailoverSettings: s.optional(s.lazy(() => automaticInputFailoverSettingsSchema)),
    inputAttachmentName: s.optional(s.string()),
    inputId: s.optional(s.string()),
    inputSettings: s.optional(s.lazy(() => inputSettingsSchema)),
    logicalInterfaceNames: s.optional(s.array(s.string())),
    _keysMap: {
      automaticInputFailoverSettings: "AutomaticInputFailoverSettings",
      inputAttachmentName: "InputAttachmentName",
      inputId: "InputId",
      inputSettings: "InputSettings",
      logicalInterfaceNames: "LogicalInterfaceNames",
    },
  },
  { additionalProperties: s.json() },
);
