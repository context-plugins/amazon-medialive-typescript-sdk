import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { renewalSettingsSchema, type RenewalSettings } from "./renewal-settings.js";

export type ProdOfferingsPurchaseRequest = {
  /** Number of resources */
  count: number;
  /** Name for the new reservation */
  name?: string;
  renewalSettings?: RenewalSettings;
  /**
   * Unique request ID to be specified. This is needed to prevent retries from creating multiple
   * resources.
   */
  requestId?: string;
  /**
   * Requested reservation start time (UTC) in ISO-8601 format. The specified time must be between
   * the first day of the current month and one year from now. If no value is given, the default is
   * now.
   */
  start?: string;
  /** A collection of key-value pairs */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prodOfferingsPurchaseRequestSchema: Schema<ProdOfferingsPurchaseRequest> =
  s.object<ProdOfferingsPurchaseRequest>(
    {
      count: s.int(),
      name: s.optional(s.string()),
      renewalSettings: s.optional(s.lazy(() => renewalSettingsSchema)),
      requestId: s.optional(s.string()),
      start: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        count: "Count",
        name: "Name",
        renewalSettings: "RenewalSettings",
        requestId: "RequestId",
        start: "Start",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
