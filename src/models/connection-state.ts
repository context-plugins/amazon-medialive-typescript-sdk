import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current connection state of the Node. */
export const ConnectionState = {
  Connected: "CONNECTED",
  Disconnected: "DISCONNECTED",
} as const;
export type ConnectionState = (typeof ConnectionState)[keyof typeof ConnectionState] | (string & {});

export const connectionStateSchema: EnumSchema<ConnectionState> = s.enumOf<ConnectionState>(ConnectionState);
