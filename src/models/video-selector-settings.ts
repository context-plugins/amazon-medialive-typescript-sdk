import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { videoSelectorPidSchema, type VideoSelectorPid } from "./video-selector-pid.js";
import { videoSelectorProgramIdSchema, type VideoSelectorProgramId } from "./video-selector-program-id.js";

export type VideoSelectorSettings = {
  videoSelectorPid?: VideoSelectorPid;
  videoSelectorProgramId?: VideoSelectorProgramId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const videoSelectorSettingsSchema: Schema<VideoSelectorSettings> = s.object<VideoSelectorSettings>(
  {
    videoSelectorPid: s.optional(s.lazy(() => videoSelectorPidSchema)),
    videoSelectorProgramId: s.optional(s.lazy(() => videoSelectorProgramIdSchema)),
    _keysMap: {
      videoSelectorPid: "VideoSelectorPid",
      videoSelectorProgramId: "VideoSelectorProgramId",
    },
  },
  { additionalProperties: s.json() },
);
