import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProdInputDevicesTransferRequest = {
  /** The AWS account ID (12 digits) for the recipient of the device transfer. */
  targetCustomerId?: string;
  /** The target AWS region to transfer the device. */
  targetRegion?: string;
  /** An optional message for the recipient. Maximum 280 characters. */
  transferMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodInputDevicesTransferRequestSchema: Schema<ProdInputDevicesTransferRequest> =
  s.object<ProdInputDevicesTransferRequest>(
    {
      targetCustomerId: s.optional(s.string()),
      targetRegion: s.optional(s.string()),
      transferMessage: s.optional(s.string()),
      _keysMap: {
        targetCustomerId: "TargetCustomerId",
        targetRegion: "TargetRegion",
        transferMessage: "TransferMessage",
      },
    },
    { additionalProperties: s.json() },
  );
