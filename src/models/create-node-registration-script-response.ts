import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateNodeRegistrationScriptResponse = {
  /**
   * A script that can be run on a Bring Your Own Device Elemental Anywhere system to create a node
   * in a cluster.
   */
  nodeRegistrationScript?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createNodeRegistrationScriptResponseSchema: Schema<CreateNodeRegistrationScriptResponse> =
  s.object<CreateNodeRegistrationScriptResponse>(
    {
      nodeRegistrationScript: s.optional(s.string()),
      _keysMap: {
        nodeRegistrationScript: "NodeRegistrationScript",
      },
    },
    { additionalProperties: s.json() },
  );
