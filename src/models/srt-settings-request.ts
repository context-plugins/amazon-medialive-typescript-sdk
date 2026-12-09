import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { srtCallerSourceRequestSchema, type SrtCallerSourceRequest } from "./srt-caller-source-request.js";
import {
  srtListenerSettingsRequestSchema,
  type SrtListenerSettingsRequest,
} from "./srt-listener-settings-request.js";

export type SrtSettingsRequest = {
  srtCallerSources?: SrtCallerSourceRequest[];
  srtListenerSettings?: SrtListenerSettingsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtSettingsRequestSchema: Schema<SrtSettingsRequest> = s.object<SrtSettingsRequest>(
  {
    srtCallerSources: s.optional(s.array(s.lazy(() => srtCallerSourceRequestSchema))),
    srtListenerSettings: s.optional(s.lazy(() => srtListenerSettingsRequestSchema)),
    _keysMap: {
      srtCallerSources: "SrtCallerSources",
      srtListenerSettings: "SrtListenerSettings",
    },
  },
  { additionalProperties: s.json() },
);
