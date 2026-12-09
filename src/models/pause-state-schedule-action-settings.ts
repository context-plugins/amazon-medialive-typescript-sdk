import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  pipelinePauseStateSettingsSchema,
  type PipelinePauseStateSettings,
} from "./pipeline-pause-state-settings.js";

export type PauseStateScheduleActionSettings = {
  pipelines?: PipelinePauseStateSettings[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pauseStateScheduleActionSettingsSchema: Schema<PauseStateScheduleActionSettings> =
  s.object<PauseStateScheduleActionSettings>(
    {
      pipelines: s.optional(s.array(s.lazy(() => pipelinePauseStateSettingsSchema))),
      _keysMap: {
        pipelines: "Pipelines",
      },
    },
    { additionalProperties: s.json() },
  );
