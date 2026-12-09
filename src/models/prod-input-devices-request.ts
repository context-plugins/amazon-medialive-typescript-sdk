import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputDeviceConfigurableSettingsSchema,
  type InputDeviceConfigurableSettings,
} from "./input-device-configurable-settings.js";

export type ProdInputDevicesRequest = {
  hdDeviceSettings?: InputDeviceConfigurableSettings;
  /** The name that you assigned to this input device (not the unique ID). */
  name?: string;
  uhdDeviceSettings?: InputDeviceConfigurableSettings;
  /** The Availability Zone you want associated with this input device. */
  availabilityZone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodInputDevicesRequestSchema: Schema<ProdInputDevicesRequest> =
  s.object<ProdInputDevicesRequest>(
    {
      hdDeviceSettings: s.optional(s.lazy(() => inputDeviceConfigurableSettingsSchema)),
      name: s.optional(s.string()),
      uhdDeviceSettings: s.optional(s.lazy(() => inputDeviceConfigurableSettingsSchema)),
      availabilityZone: s.optional(s.string()),
      _keysMap: {
        hdDeviceSettings: "HdDeviceSettings",
        name: "Name",
        uhdDeviceSettings: "UhdDeviceSettings",
        availabilityZone: "AvailabilityZone",
      },
    },
    { additionalProperties: s.json() },
  );
