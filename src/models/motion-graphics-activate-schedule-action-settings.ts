import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MotionGraphicsActivateScheduleActionSettings = {
  /**
   * Duration (in milliseconds) that motion graphics should render on to the video stream. Leaving
   * out this property or setting to 0 will result in rendering continuing until a deactivate action
   * is processed.
   */
  duration?: number;
  /** Key used to extract the password from EC2 Parameter store */
  passwordParam?: string;
  /** URI of the HTML5 content to be rendered into the live stream. */
  url?: string;
  /** Documentation update needed */
  username?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const motionGraphicsActivateScheduleActionSettingsSchema: Schema<MotionGraphicsActivateScheduleActionSettings> =
  s.object<MotionGraphicsActivateScheduleActionSettings>(
    {
      duration: s.optional(s.int()),
      passwordParam: s.optional(s.string()),
      url: s.optional(s.string()),
      username: s.optional(s.string()),
      _keysMap: {
        duration: "Duration",
        passwordParam: "PasswordParam",
        url: "Url",
        username: "Username",
      },
    },
    { additionalProperties: s.json() },
  );
