import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cannedAclSchema, type CannedAcl } from "./canned-acl.js";

export type HlsS3Settings = {
  /** Specify the canned ACL to apply to each S3 request. Defaults to none. */
  cannedAcl?: CannedAcl;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hlsS3SettingsSchema: Schema<HlsS3Settings> = s.object<HlsS3Settings>(
  {
    cannedAcl: s.optional(s.lazy(() => cannedAclSchema)),
    _keysMap: {
      cannedAcl: "CannedAcl",
    },
  },
  { additionalProperties: s.json() },
);
