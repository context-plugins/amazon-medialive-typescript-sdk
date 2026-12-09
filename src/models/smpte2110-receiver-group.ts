import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  smpte2110ReceiverGroupSdpSettingsSchema,
  type Smpte2110ReceiverGroupSdpSettings,
} from "./smpte2110-receiver-group-sdp-settings.js";

export type Smpte2110ReceiverGroup = {
  sdpSettings?: Smpte2110ReceiverGroupSdpSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smpte2110ReceiverGroupSchema: Schema<Smpte2110ReceiverGroup> = s.object<Smpte2110ReceiverGroup>(
  {
    sdpSettings: s.optional(s.lazy(() => smpte2110ReceiverGroupSdpSettingsSchema)),
    _keysMap: {
      sdpSettings: "SdpSettings",
    },
  },
  { additionalProperties: s.json() },
);
