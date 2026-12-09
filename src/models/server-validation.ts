import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Check HTTPS server certificates. When set to checkCryptographyOnly, cryptography in the
 * certificate will be checked, but not the server's name. Certain subdomains (notably S3 buckets
 * that use dots in the bucket name) do not strictly match the corresponding certificate's wildcard
 * pattern and would otherwise cause the event to error. This setting is ignored for protocols that
 * do not use https.
 */
export const ServerValidation = {
  CheckCryptographyAndValidateName: "CHECK_CRYPTOGRAPHY_AND_VALIDATE_NAME",
  CheckCryptographyOnly: "CHECK_CRYPTOGRAPHY_ONLY",
} as const;
export type ServerValidation = (typeof ServerValidation)[keyof typeof ServerValidation] | (string & {});

export const serverValidationSchema: EnumSchema<ServerValidation> =
  s.enumOf<ServerValidation>(ServerValidation);
