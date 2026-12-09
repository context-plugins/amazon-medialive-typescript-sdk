import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If set to verifyAuthenticity, verify the https certificate chain to a trusted Certificate
 * Authority (CA). This will cause https outputs to self-signed certificates to fail.
 */
export const CertificateMode = {
  SelfSigned: "SELF_SIGNED",
  VerifyAuthenticity: "VERIFY_AUTHENTICITY",
} as const;
export type CertificateMode = (typeof CertificateMode)[keyof typeof CertificateMode] | (string & {});

export const certificateModeSchema: EnumSchema<CertificateMode> = s.enumOf<CertificateMode>(CertificateMode);
