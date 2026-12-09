import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The log level being written to CloudWatch Logs. */
export const LogLevelEnum = {
  Error: "ERROR",
  Warning: "WARNING",
  Info: "INFO",
  Debug: "DEBUG",
  Disabled: "DISABLED",
} as const;
export type LogLevelEnum = (typeof LogLevelEnum)[keyof typeof LogLevelEnum] | (string & {});

export const logLevelEnumSchema: EnumSchema<LogLevelEnum> = s.enumOf<LogLevelEnum>(LogLevelEnum);
