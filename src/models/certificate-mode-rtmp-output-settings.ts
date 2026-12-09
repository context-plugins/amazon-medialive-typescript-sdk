import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If set to verifyAuthenticity, verify the tls certificate chain to a trusted Certificate Authority
 * (CA). This will cause rtmps outputs with self-signed certificates to fail.
 */
export const CertificateModeRtmpOutputSettings = {
  SelfSigned: "SELF_SIGNED",
  VerifyAuthenticity: "VERIFY_AUTHENTICITY",
} as const;
export type CertificateModeRtmpOutputSettings =
  | (typeof CertificateModeRtmpOutputSettings)[keyof typeof CertificateModeRtmpOutputSettings]
  | (string & {});

export const certificateModeRtmpOutputSettingsSchema: EnumSchema<CertificateModeRtmpOutputSettings> =
  s.enumOf<CertificateModeRtmpOutputSettings>(CertificateModeRtmpOutputSettings);
