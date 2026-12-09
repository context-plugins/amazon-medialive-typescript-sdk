import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { archiveAllowedFlagSchema, type ArchiveAllowedFlag } from "./archive-allowed-flag.js";
import { deviceRestrictionsSchema, type DeviceRestrictions } from "./device-restrictions.js";
import {
  noRegionalBlackoutFlagScte35DeliveryRestrictionsSchema,
  type NoRegionalBlackoutFlagScte35DeliveryRestrictions,
} from "./no-regional-blackout-flag-scte35-delivery-restrictions.js";
import {
  webDeliveryAllowedFlagScte35DeliveryRestrictionsSchema,
  type WebDeliveryAllowedFlagScte35DeliveryRestrictions,
} from "./web-delivery-allowed-flag-scte35-delivery-restrictions.js";

export type Scte35DeliveryRestrictions = {
  /** Corresponds to SCTE-35 archive_allowed_flag. */
  archiveAllowedFlag: ArchiveAllowedFlag;
  /** Corresponds to SCTE-35 device_restrictions parameter. */
  deviceRestrictions: DeviceRestrictions;
  /** Corresponds to SCTE-35 no_regional_blackout_flag parameter. */
  noRegionalBlackoutFlag: NoRegionalBlackoutFlagScte35DeliveryRestrictions;
  /** Corresponds to SCTE-35 web_delivery_allowed_flag parameter. */
  webDeliveryAllowedFlag: WebDeliveryAllowedFlagScte35DeliveryRestrictions;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scte35DeliveryRestrictionsSchema: Schema<Scte35DeliveryRestrictions> =
  s.object<Scte35DeliveryRestrictions>(
    {
      archiveAllowedFlag: archiveAllowedFlagSchema,
      deviceRestrictions: deviceRestrictionsSchema,
      noRegionalBlackoutFlag: noRegionalBlackoutFlagScte35DeliveryRestrictionsSchema,
      webDeliveryAllowedFlag: webDeliveryAllowedFlagScte35DeliveryRestrictionsSchema,
      _keysMap: {
        archiveAllowedFlag: "ArchiveAllowedFlag",
        deviceRestrictions: "DeviceRestrictions",
        noRegionalBlackoutFlag: "NoRegionalBlackoutFlag",
        webDeliveryAllowedFlag: "WebDeliveryAllowedFlag",
      },
    },
    { additionalProperties: s.json() },
  );
