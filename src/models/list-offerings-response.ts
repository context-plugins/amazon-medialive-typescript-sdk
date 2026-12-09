import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offeringSchema, type Offering } from "./offering.js";

export type ListOfferingsResponse = {
  /** Token to retrieve the next page of results */
  nextToken?: string;
  /** List of offerings */
  offerings?: Offering[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listOfferingsResponseSchema: Schema<ListOfferingsResponse> = s.object<ListOfferingsResponse>(
  {
    nextToken: s.optional(s.string()),
    offerings: s.optional(s.array(s.lazy(() => offeringSchema))),
    _keysMap: {
      nextToken: "NextToken",
      offerings: "Offerings",
    },
  },
  { additionalProperties: s.json() },
);
