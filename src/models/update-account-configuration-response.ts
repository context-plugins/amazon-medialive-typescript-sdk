import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountConfigurationSchema, type AccountConfiguration } from "./account-configuration.js";

export type UpdateAccountConfigurationResponse = {
  accountConfiguration?: AccountConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAccountConfigurationResponseSchema: Schema<UpdateAccountConfigurationResponse> =
  s.object<UpdateAccountConfigurationResponse>(
    {
      accountConfiguration: s.optional(s.lazy(() => accountConfigurationSchema)),
      _keysMap: {
        accountConfiguration: "AccountConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
