import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Corresponds to SCTE-35 web_delivery_allowed_flag parameter. */
export const WebDeliveryAllowedFlagScte35DeliveryRestrictions = {
  WebDeliveryNotAllowed: "WEB_DELIVERY_NOT_ALLOWED",
  WebDeliveryAllowed: "WEB_DELIVERY_ALLOWED",
} as const;
export type WebDeliveryAllowedFlagScte35DeliveryRestrictions =
  | (typeof WebDeliveryAllowedFlagScte35DeliveryRestrictions)[keyof typeof WebDeliveryAllowedFlagScte35DeliveryRestrictions]
  | (string & {});

export const webDeliveryAllowedFlagScte35DeliveryRestrictionsSchema: EnumSchema<WebDeliveryAllowedFlagScte35DeliveryRestrictions> =
  s.enumOf<WebDeliveryAllowedFlagScte35DeliveryRestrictions>(
    WebDeliveryAllowedFlagScte35DeliveryRestrictions,
  );
