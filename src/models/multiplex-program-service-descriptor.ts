import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiplexProgramServiceDescriptor = {
  /** Name of the provider. */
  providerName: string;
  /** Name of the service. */
  serviceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexProgramServiceDescriptorSchema: Schema<MultiplexProgramServiceDescriptor> =
  s.object<MultiplexProgramServiceDescriptor>(
    {
      providerName: s.string(),
      serviceName: s.string(),
      _keysMap: {
        providerName: "ProviderName",
        serviceName: "ServiceName",
      },
    },
    { additionalProperties: s.json() },
  );
