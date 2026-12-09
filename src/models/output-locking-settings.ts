import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { disabledLockingSettingsSchema, type DisabledLockingSettings } from "./disabled-locking-settings.js";
import { epochLockingSettingsSchema, type EpochLockingSettings } from "./epoch-locking-settings.js";
import { pipelineLockingSettingsSchema, type PipelineLockingSettings } from "./pipeline-locking-settings.js";

export type OutputLockingSettings = {
  epochLockingSettings?: EpochLockingSettings;
  pipelineLockingSettings?: PipelineLockingSettings;
  disabledLockingSettings?: DisabledLockingSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputLockingSettingsSchema: Schema<OutputLockingSettings> = s.object<OutputLockingSettings>(
  {
    epochLockingSettings: s.optional(s.lazy(() => epochLockingSettingsSchema)),
    pipelineLockingSettings: s.optional(s.lazy(() => pipelineLockingSettingsSchema)),
    disabledLockingSettings: s.optional(s.lazy(() => disabledLockingSettingsSchema)),
    _keysMap: {
      epochLockingSettings: "EpochLockingSettings",
      pipelineLockingSettings: "PipelineLockingSettings",
      disabledLockingSettings: "DisabledLockingSettings",
    },
  },
  { additionalProperties: s.json() },
);
