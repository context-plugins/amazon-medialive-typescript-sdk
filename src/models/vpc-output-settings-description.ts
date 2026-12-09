import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type VpcOutputSettingsDescription = {
  /**
   * The Availability Zones where the vpc subnets are located. The first Availability Zone applies
   * to the first subnet in the list of subnets. The second Availability Zone applies to the second
   * subnet.
   */
  availabilityZones?: string[];
  /** A list of Elastic Network Interfaces created by MediaLive in the customer's VPC */
  networkInterfaceIds?: string[];
  /** A list of up EC2 VPC security group IDs attached to the Output VPC network interfaces. */
  securityGroupIds?: string[];
  /**
   * A list of VPC subnet IDs from the same VPC. If STANDARD channel, subnet IDs must be mapped to
   * two unique availability zones (AZ).
   */
  subnetIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vpcOutputSettingsDescriptionSchema: Schema<VpcOutputSettingsDescription> =
  s.object<VpcOutputSettingsDescription>(
    {
      availabilityZones: s.optional(s.array(s.string())),
      networkInterfaceIds: s.optional(s.array(s.string())),
      securityGroupIds: s.optional(s.array(s.string())),
      subnetIds: s.optional(s.array(s.string())),
      _keysMap: {
        availabilityZones: "AvailabilityZones",
        networkInterfaceIds: "NetworkInterfaceIds",
        securityGroupIds: "SecurityGroupIds",
        subnetIds: "SubnetIds",
      },
    },
    { additionalProperties: s.json() },
  );
