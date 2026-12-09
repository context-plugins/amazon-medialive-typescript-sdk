import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectionStateAwsElementalMediaLiveProdApiSchema,
  type ConnectionStateAwsElementalMediaLiveProdApi,
} from "./connection-state-aws-elemental-media-live-prod-api.js";
import { deviceSettingsSyncStateSchema, type DeviceSettingsSyncState } from "./device-settings-sync-state.js";
import { deviceUpdateStatusSchema, type DeviceUpdateStatus } from "./device-update-status.js";
import { inputDeviceHdSettingsSchema, type InputDeviceHdSettings } from "./input-device-hd-settings.js";
import {
  inputDeviceNetworkSettingsSchema,
  type InputDeviceNetworkSettings,
} from "./input-device-network-settings.js";
import { inputDeviceUhdSettingsSchema, type InputDeviceUhdSettings } from "./input-device-uhd-settings.js";
import { outputTypeSchema, type OutputType } from "./output-type.js";
import { typeHdSchema, type TypeHd } from "./type-hd.js";

export type DescribeInputDeviceResponse = {
  /** The unique ARN of the input device. */
  arn?: string;
  /** The state of the connection between the input device and AWS. */
  connectionState?: ConnectionStateAwsElementalMediaLiveProdApi;
  /**
   * The status of the action to synchronize the device configuration. If you change the
   * configuration of the input device (for example, the maximum bitrate), MediaLive sends the new
   * data to the device. The device might not update itself immediately. SYNCED means the device has
   * updated its configuration. SYNCING means that it has not updated its configuration.
   */
  deviceSettingsSyncState?: DeviceSettingsSyncState;
  /** The status of software on the input device. */
  deviceUpdateStatus?: DeviceUpdateStatus;
  hdDeviceSettings?: InputDeviceHdSettings;
  /** The unique ID of the input device. */
  id?: string;
  /** The network MAC address of the input device. */
  macAddress?: string;
  /** A name that you specify for the input device. */
  name?: string;
  networkSettings?: InputDeviceNetworkSettings;
  /** The unique serial number of the input device. */
  serialNumber?: string;
  /** The type of the input device. */
  type?: TypeHd;
  uhdDeviceSettings?: InputDeviceUhdSettings;
  /** A collection of key-value pairs. */
  tags?: Record<string, string>;
  /** The Availability Zone associated with this input device. */
  availabilityZone?: string;
  /**
   * An array of the ARNs for the MediaLive inputs attached to the device. Returned only if the
   * outputType is MEDIALIVE_INPUT.
   */
  medialiveInputArns?: string[];
  /**
   * The output attachment type of the input device. Specifies MEDIACONNECT_FLOW if this device is
   * the source for a MediaConnect flow. Specifies MEDIALIVE_INPUT if this device is the source for
   * a MediaLive input.
   */
  outputType?: OutputType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInputDeviceResponseSchema: Schema<DescribeInputDeviceResponse> =
  s.object<DescribeInputDeviceResponse>(
    {
      arn: s.optional(s.string()),
      connectionState: s.optional(s.lazy(() => connectionStateAwsElementalMediaLiveProdApiSchema)),
      deviceSettingsSyncState: s.optional(s.lazy(() => deviceSettingsSyncStateSchema)),
      deviceUpdateStatus: s.optional(s.lazy(() => deviceUpdateStatusSchema)),
      hdDeviceSettings: s.optional(s.lazy(() => inputDeviceHdSettingsSchema)),
      id: s.optional(s.string()),
      macAddress: s.optional(s.string()),
      name: s.optional(s.string()),
      networkSettings: s.optional(s.lazy(() => inputDeviceNetworkSettingsSchema)),
      serialNumber: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeHdSchema)),
      uhdDeviceSettings: s.optional(s.lazy(() => inputDeviceUhdSettingsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      availabilityZone: s.optional(s.string()),
      medialiveInputArns: s.optional(s.array(s.string())),
      outputType: s.optional(s.lazy(() => outputTypeSchema)),
      _keysMap: {
        arn: "Arn",
        connectionState: "ConnectionState",
        deviceSettingsSyncState: "DeviceSettingsSyncState",
        deviceUpdateStatus: "DeviceUpdateStatus",
        hdDeviceSettings: "HdDeviceSettings",
        id: "Id",
        macAddress: "MacAddress",
        name: "Name",
        networkSettings: "NetworkSettings",
        serialNumber: "SerialNumber",
        type: "Type",
        uhdDeviceSettings: "UhdDeviceSettings",
        tags: "Tags",
        availabilityZone: "AvailabilityZone",
        medialiveInputArns: "MedialiveInputArns",
        outputType: "OutputType",
      },
    },
    { additionalProperties: s.json() },
  );
