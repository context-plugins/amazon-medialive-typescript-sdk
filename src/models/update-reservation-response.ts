import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  reservationAwsElementalMediaLiveProdApiSchema,
  type ReservationAwsElementalMediaLiveProdApi,
} from "./reservation-aws-elemental-media-live-prod-api.js";

export type UpdateReservationResponse = {
  reservation?: ReservationAwsElementalMediaLiveProdApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateReservationResponseSchema: Schema<UpdateReservationResponse> =
  s.object<UpdateReservationResponse>(
    {
      reservation: s.optional(s.lazy(() => reservationAwsElementalMediaLiveProdApiSchema)),
      _keysMap: {
        reservation: "Reservation",
      },
    },
    { additionalProperties: s.json() },
  );
