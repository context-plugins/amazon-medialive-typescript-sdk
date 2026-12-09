import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The initial role current role of the Node in the Cluster. ACTIVE means the Node is available for
 * encoding. BACKUP means the Node is a redundant Node and might get used if an ACTIVE Node fails.
 */
export const Role = {
  Backup: "BACKUP",
  Active: "ACTIVE",
} as const;
export type Role = (typeof Role)[keyof typeof Role] | (string & {});

export const roleSchema: EnumSchema<Role> = s.enumOf<Role>(Role);
