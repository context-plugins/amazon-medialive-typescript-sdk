import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the connection between the input device and AWS. */
export const ConnectionStateAwsElementalMediaLiveProdApi = {
  Disconnected: "DISCONNECTED",
  Connected: "CONNECTED",
} as const;
export type ConnectionStateAwsElementalMediaLiveProdApi =
  | (typeof ConnectionStateAwsElementalMediaLiveProdApi)[keyof typeof ConnectionStateAwsElementalMediaLiveProdApi]
  | (string & {});

export const connectionStateAwsElementalMediaLiveProdApiSchema: EnumSchema<ConnectionStateAwsElementalMediaLiveProdApi> =
  s.enumOf<ConnectionStateAwsElementalMediaLiveProdApi>(ConnectionStateAwsElementalMediaLiveProdApi);
