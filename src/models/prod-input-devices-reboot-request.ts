import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { forceSchema, type Force } from "./force.js";

export type ProdInputDevicesRebootRequest = {
  /**
   * Force a reboot of an input device. If the device is streaming, it will stop streaming and begin
   * rebooting within a few seconds of sending the command. If the device was streaming prior to the
   * reboot, the device will resume streaming when the reboot completes.
   */
  force?: Force;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodInputDevicesRebootRequestSchema: Schema<ProdInputDevicesRebootRequest> =
  s.object<ProdInputDevicesRebootRequest>(
    {
      force: s.optional(s.lazy(() => forceSchema)),
      _keysMap: {
        force: "Force",
      },
    },
    { additionalProperties: s.json() },
  );
