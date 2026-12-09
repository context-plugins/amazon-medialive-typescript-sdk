import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputSdtSchema, type OutputSdt } from "./output-sdt.js";

export type DvbSdtSettings = {
  /**
   * Selects method of inserting SDT information into output stream. The sdtFollow setting copies
   * SDT information from input stream to output stream. The sdtFollowIfPresent setting copies SDT
   * information from input stream to output stream if SDT information is present in the input,
   * otherwise it will fall back on the user-defined values. The sdtManual setting means user will
   * enter the SDT information. The sdtNone setting means output stream will not contain SDT
   * information.
   */
  outputSdt?: OutputSdt;
  /** The number of milliseconds between instances of this table in the output transport stream. */
  repInterval?: number;
  /**
   * The service name placed in the serviceDescriptor in the Service Description Table. Maximum
   * length is 256 characters.
   */
  serviceName?: string;
  /**
   * The service provider name placed in the serviceDescriptor in the Service Description Table.
   * Maximum length is 256 characters.
   */
  serviceProviderName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dvbSdtSettingsSchema: Schema<DvbSdtSettings> = s.object<DvbSdtSettings>(
  {
    outputSdt: s.optional(s.lazy(() => outputSdtSchema)),
    repInterval: s.optional(s.int()),
    serviceName: s.optional(s.string()),
    serviceProviderName: s.optional(s.string()),
    _keysMap: {
      outputSdt: "OutputSdt",
      repInterval: "RepInterval",
      serviceName: "ServiceName",
      serviceProviderName: "ServiceProviderName",
    },
  },
  { additionalProperties: s.json() },
);
