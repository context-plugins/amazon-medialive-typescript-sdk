import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputDeviceRequest = {
  /** The unique ID for the device. */
  id?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputDeviceRequestSchema: Schema<InputDeviceRequest> = s.object<InputDeviceRequest>(
  {
    id: s.optional(s.string()),
    _keysMap: {
      id: "Id",
    },
  },
  { additionalProperties: s.json() },
);
