import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcOutputSettings = {
  /**
   * List of public address allocation ids to associate with ENIs that will be created in Output
   * VPC. Must specify one for SINGLE_PIPELINE, two for STANDARD channels
   */
  publicAddressAllocationIds?: string[];
  /**
   * A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces. If
   * none are specified then the VPC default security group will be used
   */
  securityGroupIds?: string[];
  /**
   * A list of VPC subnet IDs from the same VPC. If STANDARD channel, subnet IDs must be mapped to
   * two unique availability zones (AZ).
   */
  subnetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcOutputSettingsSchema: Schema<VpcOutputSettings> = s.object<VpcOutputSettings>(
  {
    publicAddressAllocationIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    subnetIds: s.array(s.string()),
    _keysMap: {
      publicAddressAllocationIds: "PublicAddressAllocationIds",
      securityGroupIds: "SecurityGroupIds",
      subnetIds: "SubnetIds",
    },
  },
  { additionalProperties: s.json() },
);
