import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputDeviceSummarySchema, type InputDeviceSummary } from "./input-device-summary.js";

export type ListInputDevicesResponse = {
  /** The list of input devices. */
  inputDevices?: InputDeviceSummary[];
  /** A token to get additional list results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInputDevicesResponseSchema: Schema<ListInputDevicesResponse> =
  s.object<ListInputDevicesResponse>(
    {
      inputDevices: s.optional(s.array(s.lazy(() => inputDeviceSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        inputDevices: "InputDevices",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
