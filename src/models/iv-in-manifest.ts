import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For use with encryptionType. The IV (Initialization Vector) is a 128-bit number used in
 * conjunction with the key for encrypting blocks. If set to "include", IV is listed in the
 * manifest, otherwise the IV is not in the manifest.
 */
export const IvInManifest = {
  Exclude: "EXCLUDE",
  Include: "INCLUDE",
} as const;
export type IvInManifest = (typeof IvInManifest)[keyof typeof IvInManifest] | (string & {});

export const ivInManifestSchema: EnumSchema<IvInManifest> = s.enumOf<IvInManifest>(IvInManifest);
