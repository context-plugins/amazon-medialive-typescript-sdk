import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { durationUnitsSchema, type DurationUnits } from "./duration-units.js";
import { offeringTypeSchema, type OfferingType } from "./offering-type.js";
import {
  reservationResourceSpecificationSchema,
  type ReservationResourceSpecification,
} from "./reservation-resource-specification.js";

export type DescribeOfferingResponse = {
  /** Unique offering ARN, e.g. 'arn:aws:medialive:us-west-2:123456789012:offering:87654321' */
  arn?: string;
  /** Currency code for usagePrice and fixedPrice in ISO-4217 format, e.g. 'USD' */
  currencyCode?: string;
  /** Lease duration, e.g. '12' */
  duration?: number;
  /** Units for duration, e.g. 'MONTHS' */
  durationUnits?: DurationUnits;
  /** One-time charge for each reserved resource, e.g. '0.0' for a NO_UPFRONT offering */
  fixedPrice?: number;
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
  resourceSpecification?: ReservationResourceSpecification;
  /** Recurring usage charge for each reserved resource, e.g. '157.0' */
  usagePrice?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOfferingResponseSchema: Schema<DescribeOfferingResponse> =
  s.object<DescribeOfferingResponse>(
    {
      arn: s.optional(s.string()),
      currencyCode: s.optional(s.string()),
      duration: s.optional(s.int()),
      durationUnits: s.optional(s.lazy(() => durationUnitsSchema)),
      fixedPrice: s.optional(s.float64()),
      offeringDescription: s.optional(s.string()),
      offeringId: s.optional(s.string()),
      offeringType: s.optional(s.lazy(() => offeringTypeSchema)),
      region: s.optional(s.string()),
      resourceSpecification: s.optional(s.lazy(() => reservationResourceSpecificationSchema)),
      usagePrice: s.optional(s.float64()),
      _keysMap: {
        arn: "Arn",
        currencyCode: "CurrencyCode",
        duration: "Duration",
        durationUnits: "DurationUnits",
        fixedPrice: "FixedPrice",
        offeringDescription: "OfferingDescription",
        offeringId: "OfferingId",
        offeringType: "OfferingType",
        region: "Region",
        resourceSpecification: "ResourceSpecification",
        usagePrice: "UsagePrice",
      },
    },
    { additionalProperties: s.json() },
  );
