import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InputVpcRequest = {
  /**
   * A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.
   * Requires subnetIds. If none are specified then the VPC default security group will be used.
   */
  securityGroupIds?: string[];
  /**
   * A list of 2 VPC subnet IDs from the same VPC. Subnet IDs must be mapped to two unique
   * availability zones (AZ).
   */
  subnetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inputVpcRequestSchema: Schema<InputVpcRequest> = s.object<InputVpcRequest>(
  {
    securityGroupIds: s.optional(s.array(s.string())),
    subnetIds: s.array(s.string()),
    _keysMap: {
      securityGroupIds: "SecurityGroupIds",
      subnetIds: "SubnetIds",
    },
  },
  { additionalProperties: s.json() },
);
