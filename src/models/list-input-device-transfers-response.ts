import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  transferringInputDeviceSummarySchema,
  type TransferringInputDeviceSummary,
} from "./transferring-input-device-summary.js";

export type ListInputDeviceTransfersResponse = {
  /** The list of devices that you are transferring or are being transferred to you. */
  inputDeviceTransfers?: TransferringInputDeviceSummary[];
  /** A token to get additional list results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInputDeviceTransfersResponseSchema: Schema<ListInputDeviceTransfersResponse> =
  s.object<ListInputDeviceTransfersResponse>(
    {
      inputDeviceTransfers: s.optional(s.array(s.lazy(() => transferringInputDeviceSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        inputDeviceTransfers: "InputDeviceTransfers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
