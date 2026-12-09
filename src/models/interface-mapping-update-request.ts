import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InterfaceMappingUpdateRequest = {
  /**
   * The logical name for one interface (on every Node) that handles a specific type of traffic. We
   * recommend that the name hints at the physical interface it applies to. For example, it could
   * refer to the traffic that the physical interface handles. For example, my-Inputs-Interface.
   */
  logicalInterfaceName?: string;
  /**
   * The ID of the network that you want to connect to the specified logicalInterfaceName. You can
   * use the ListNetworks operation to discover all the IDs.
   */
  networkId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const interfaceMappingUpdateRequestSchema: Schema<InterfaceMappingUpdateRequest> =
  s.object<InterfaceMappingUpdateRequest>(
    {
      logicalInterfaceName: s.optional(s.string()),
      networkId: s.optional(s.string()),
      _keysMap: {
        logicalInterfaceName: "LogicalInterfaceName",
        networkId: "NetworkId",
      },
    },
    { additionalProperties: s.json() },
  );
