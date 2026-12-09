import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservationAwsElementalMediaLiveProdApiSchema,
  type ReservationAwsElementalMediaLiveProdApi,
} from "./reservation-aws-elemental-media-live-prod-api.js";

export type ListReservationsResponse = {
  /** Token to retrieve the next page of results */
  nextToken?: string;
  /** List of reservations */
  reservations?: ReservationAwsElementalMediaLiveProdApi[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReservationsResponseSchema: Schema<ListReservationsResponse> =
  s.object<ListReservationsResponse>(
    {
      nextToken: s.optional(s.string()),
      reservations: s.optional(s.array(s.lazy(() => reservationAwsElementalMediaLiveProdApiSchema))),
      _keysMap: {
        nextToken: "NextToken",
        reservations: "Reservations",
      },
    },
    { additionalProperties: s.json() },
  );
