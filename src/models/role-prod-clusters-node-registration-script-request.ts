import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The initial role of the Node in the Cluster. ACTIVE means the Node is available for encoding.
 * BACKUP means the Node is a redundant Node and might get used if an ACTIVE Node fails.
 */
export const RoleProdClustersNodeRegistrationScriptRequest = {
  Backup: "BACKUP",
  Active: "ACTIVE",
} as const;
export type RoleProdClustersNodeRegistrationScriptRequest =
  | (typeof RoleProdClustersNodeRegistrationScriptRequest)[keyof typeof RoleProdClustersNodeRegistrationScriptRequest]
  | (string & {});

export const roleProdClustersNodeRegistrationScriptRequestSchema: EnumSchema<RoleProdClustersNodeRegistrationScriptRequest> =
  s.enumOf<RoleProdClustersNodeRegistrationScriptRequest>(RoleProdClustersNodeRegistrationScriptRequest);
