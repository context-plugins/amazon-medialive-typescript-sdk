import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { m2TsSettingsSchema, type M2TsSettings } from "./m2-ts-settings.js";

export type MediaConnectRouterContainerSettings = {
  m2TsSettings?: M2TsSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaConnectRouterContainerSettingsSchema: Schema<MediaConnectRouterContainerSettings> =
  s.object<MediaConnectRouterContainerSettings>(
    {
      m2TsSettings: s.optional(s.lazy(() => m2TsSettingsSchema)),
      _keysMap: {
        m2TsSettings: "M2tsSettings",
      },
    },
    { additionalProperties: s.json() },
  );
