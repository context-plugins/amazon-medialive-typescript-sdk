import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { smpte2110ReceiverGroupSchema, type Smpte2110ReceiverGroup } from "./smpte2110-receiver-group.js";

export type Smpte2110ReceiverGroupSettings = {
  smpte2110ReceiverGroups?: Smpte2110ReceiverGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smpte2110ReceiverGroupSettingsSchema: Schema<Smpte2110ReceiverGroupSettings> =
  s.object<Smpte2110ReceiverGroupSettings>(
    {
      smpte2110ReceiverGroups: s.optional(s.array(s.lazy(() => smpte2110ReceiverGroupSchema))),
      _keysMap: {
        smpte2110ReceiverGroups: "Smpte2110ReceiverGroups",
      },
    },
    { additionalProperties: s.json() },
  );
