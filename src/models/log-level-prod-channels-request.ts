import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The log level to write to CloudWatch Logs. */
export const LogLevelProdChannelsRequest = {
  Error: "ERROR",
  Warning: "WARNING",
  Info: "INFO",
  Debug: "DEBUG",
  Disabled: "DISABLED",
} as const;
export type LogLevelProdChannelsRequest =
  | (typeof LogLevelProdChannelsRequest)[keyof typeof LogLevelProdChannelsRequest]
  | (string & {});

export const logLevelProdChannelsRequestSchema: EnumSchema<LogLevelProdChannelsRequest> =
  s.enumOf<LogLevelProdChannelsRequest>(LogLevelProdChannelsRequest);
