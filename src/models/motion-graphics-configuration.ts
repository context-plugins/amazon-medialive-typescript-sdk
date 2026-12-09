import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { motionGraphicsInsertionSchema, type MotionGraphicsInsertion } from "./motion-graphics-insertion.js";
import { motionGraphicsSettingsSchema, type MotionGraphicsSettings } from "./motion-graphics-settings.js";

export type MotionGraphicsConfiguration = {
  motionGraphicsInsertion?: MotionGraphicsInsertion;
  motionGraphicsSettings: MotionGraphicsSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const motionGraphicsConfigurationSchema: Schema<MotionGraphicsConfiguration> =
  s.object<MotionGraphicsConfiguration>(
    {
      motionGraphicsInsertion: s.optional(s.lazy(() => motionGraphicsInsertionSchema)),
      motionGraphicsSettings: motionGraphicsSettingsSchema,
      _keysMap: {
        motionGraphicsInsertion: "MotionGraphicsInsertion",
        motionGraphicsSettings: "MotionGraphicsSettings",
      },
    },
    { additionalProperties: s.json() },
  );
