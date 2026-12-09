import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { durationUnitsSchema, type DurationUnits } from "./duration-units.js";
import { offeringTypeSchema, type OfferingType } from "./offering-type.js";
import { renewalSettingsSchema, type RenewalSettings } from "./renewal-settings.js";
import {
  reservationResourceSpecificationSchema,
  type ReservationResourceSpecification,
} from "./reservation-resource-specification.js";
import { stateActiveSchema, type StateActive } from "./state-active.js";

export type ReservationAwsElementalMediaLiveProdApi = {
  /** Unique reservation ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:reservation:1234567' */
  arn?: string;
  /** Number of reserved resources */
  count?: number;
  /** Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD' */
  currencyCode?: string;
  /** Lease duration, e.g. '12' */
  duration?: number;
  /** Units for duration, e.g. 'MONTHS' */
  durationUnits?: DurationUnits;
  /** Reservation UTC end date and time in ISO-8601 format, e.g. '2019-03-01T00:00:00' */
  end?: string;
  /** One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering */
  fixedPrice?: number;
  /** User specified reservation name */
  name?: string;
  /**
   * Offering description, e.g. 'HD AVC output at 10-20 Mbps, 30 fps, and standard VQ in US West
   * (Oregon)'
   */
  offeringDescription?: string;
  /** Unique offering ID, e.g. '87654321' */
  offeringId?: string;
  /** Offering type, e.g. 'NO_UPFRONT' */
  offeringType?: OfferingType;
  /** AWS region, e.g. 'us-west-2' */
  region?: string;
  renewalSettings?: RenewalSettings;
  /** Unique reservation ID, e.g. '1234567' */
  reservationId?: string;
  resourceSpecification?: ReservationResourceSpecification;
  /** Reservation UTC start date and time in ISO-8601 format, e.g. '2018-03-01T00:00:00' */
  start?: string;
  /** Current state of reservation, e.g. 'ACTIVE' */
  state?: StateActive;
  /** A collection of key-value pairs */
  tags?: Record<string, string>;
  /** Recurring usage charge for each reserved resource, e.g. '157.0' */
  usagePrice?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reservationAwsElementalMediaLiveProdApiSchema: Schema<ReservationAwsElementalMediaLiveProdApi> =
  s.object<ReservationAwsElementalMediaLiveProdApi>(
    {
      arn: s.optional(s.string()),
      count: s.optional(s.int()),
      currencyCode: s.optional(s.string()),
      duration: s.optional(s.int()),
      durationUnits: s.optional(s.lazy(() => durationUnitsSchema)),
      end: s.optional(s.string()),
      fixedPrice: s.optional(s.float64()),
      name: s.optional(s.string()),
      offeringDescription: s.optional(s.string()),
      offeringId: s.optional(s.string()),
      offeringType: s.optional(s.lazy(() => offeringTypeSchema)),
      region: s.optional(s.string()),
      renewalSettings: s.optional(s.lazy(() => renewalSettingsSchema)),
      reservationId: s.optional(s.string()),
      resourceSpecification: s.optional(s.lazy(() => reservationResourceSpecificationSchema)),
      start: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateActiveSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      usagePrice: s.optional(s.float64()),
      _keysMap: {
        arn: "Arn",
        count: "Count",
        currencyCode: "CurrencyCode",
        duration: "Duration",
        durationUnits: "DurationUnits",
        end: "End",
        fixedPrice: "FixedPrice",
        name: "Name",
        offeringDescription: "OfferingDescription",
        offeringId: "OfferingId",
        offeringType: "OfferingType",
        region: "Region",
        renewalSettings: "RenewalSettings",
        reservationId: "ReservationId",
        resourceSpecification: "ResourceSpecification",
        start: "Start",
        state: "State",
        tags: "Tags",
        usagePrice: "UsagePrice",
      },
    },
    { additionalProperties: s.json() },
  );
