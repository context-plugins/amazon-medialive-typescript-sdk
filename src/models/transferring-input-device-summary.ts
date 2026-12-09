import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transferTypeSchema, type TransferType } from "./transfer-type.js";

export type TransferringInputDeviceSummary = {
  /** The unique ID of the input device. */
  id?: string;
  /** The optional message that the sender has attached to the transfer. */
  message?: string;
  /** The AWS account ID for the recipient of the input device transfer. */
  targetCustomerId?: string;
  /** The type (direction) of the input device transfer. */
  transferType?: TransferType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transferringInputDeviceSummarySchema: Schema<TransferringInputDeviceSummary> =
  s.object<TransferringInputDeviceSummary>(
    {
      id: s.optional(s.string()),
      message: s.optional(s.string()),
      targetCustomerId: s.optional(s.string()),
      transferType: s.optional(s.lazy(() => transferTypeSchema)),
      _keysMap: {
        id: "Id",
        message: "Message",
        targetCustomerId: "TargetCustomerId",
        transferType: "TransferType",
      },
    },
    { additionalProperties: s.json() },
  );
