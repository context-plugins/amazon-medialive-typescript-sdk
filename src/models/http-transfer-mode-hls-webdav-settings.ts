import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specify whether or not to use chunked transfer encoding to WebDAV. */
export const HttpTransferModeHlsWebdavSettings = {
  Chunked: "CHUNKED",
  NonChunked: "NON_CHUNKED",
} as const;
export type HttpTransferModeHlsWebdavSettings =
  | (typeof HttpTransferModeHlsWebdavSettings)[keyof typeof HttpTransferModeHlsWebdavSettings]
  | (string & {});

export const httpTransferModeHlsWebdavSettingsSchema: EnumSchema<HttpTransferModeHlsWebdavSettings> =
  s.enumOf<HttpTransferModeHlsWebdavSettings>(HttpTransferModeHlsWebdavSettings);
