import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify the canned ACL to apply to each S3 request. Defaults to none. */
export const CannedAcl = {
  AuthenticatedRead: "AUTHENTICATED_READ",
  BucketOwnerFullControl: "BUCKET_OWNER_FULL_CONTROL",
  BucketOwnerRead: "BUCKET_OWNER_READ",
  PublicRead: "PUBLIC_READ",
} as const;
export type CannedAcl = (typeof CannedAcl)[keyof typeof CannedAcl] | (string & {});

export const cannedAclSchema: EnumSchema<CannedAcl> = s.enumOf<CannedAcl>(CannedAcl);
