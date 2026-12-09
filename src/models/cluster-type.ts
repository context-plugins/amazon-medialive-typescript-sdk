import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The hardware type for the Cluster */
export const ClusterType = {
  OnPremises: "ON_PREMISES",
} as const;
export type ClusterType = (typeof ClusterType)[keyof typeof ClusterType] | (string & {});

export const clusterTypeSchema: EnumSchema<ClusterType> = s.enumOf<ClusterType>(ClusterType);
