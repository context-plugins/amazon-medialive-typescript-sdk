import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The location of this input. AWS, for an input existing in the AWS Cloud, On-Prem for an input in
 * a customer network.
 */
export const InputNetworkLocation = {
  Aws: "AWS",
  OnPremises: "ON_PREMISES",
} as const;
export type InputNetworkLocation =
  | (typeof InputNetworkLocation)[keyof typeof InputNetworkLocation]
  | (string & {});

export const inputNetworkLocationSchema: EnumSchema<InputNetworkLocation> =
  s.enumOf<InputNetworkLocation>(InputNetworkLocation);
