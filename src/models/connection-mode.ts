import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the mode the output should use for connection establishment. CALLER mode requires URL,
 * LISTENER mode requires port.
 */
export const ConnectionMode = {
  Caller: "CALLER",
  Listener: "LISTENER",
} as const;
export type ConnectionMode = (typeof ConnectionMode)[keyof typeof ConnectionMode] | (string & {});

export const connectionModeSchema: EnumSchema<ConnectionMode> = s.enumOf<ConnectionMode>(ConnectionMode);
