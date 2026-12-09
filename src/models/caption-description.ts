import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessibilitySchema, type Accessibility } from "./accessibility.js";
import { captionDashRoleSchema, type CaptionDashRole } from "./caption-dash-role.js";
import {
  captionDestinationSettingsSchema,
  type CaptionDestinationSettings,
} from "./caption-destination-settings.js";
import {
  dvbDashAccessibilityCaptionDescriptionSchema,
  type DvbDashAccessibilityCaptionDescription,
} from "./dvb-dash-accessibility-caption-description.js";

export type CaptionDescription = {
  /**
   * Indicates whether the caption track implements accessibility features such as written
   * descriptions of spoken dialog, music, and sounds. This signaling is added to HLS output group
   * and MediaPackage output group.
   */
  accessibility?: Accessibility;
  /**
   * Specifies which input caption selector to use as a caption source when generating output
   * captions. This field should match a captionSelector name.
   */
  captionSelectorName: string;
  destinationSettings?: CaptionDestinationSettings;
  /** ISO 639-2 three-digit code: http://www.loc.gov/standards/iso639-2/ */
  languageCode?: string;
  /**
   * Human readable information to indicate captions available for players (eg. English, or
   * Spanish).
   */
  languageDescription?: string;
  /**
   * Name of the caption description. Used to associate a caption description with an output. Names
   * must be unique within an event.
   */
  name: string;
  /**
   * Identifies the DASH roles to assign to this captions output. Applies only when the captions
   * output is configured for DVB DASH accessibility signaling.
   */
  captionDashRoles?: CaptionDashRole[];
  /**
   * Identifies DVB DASH accessibility signaling in this captions output. Used in Microsoft Smooth
   * Streaming outputs to signal accessibility information to packagers.
   */
  dvbDashAccessibility?: DvbDashAccessibilityCaptionDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captionDescriptionSchema: Schema<CaptionDescription> = s.object<CaptionDescription>(
  {
    accessibility: s.optional(s.lazy(() => accessibilitySchema)),
    captionSelectorName: s.string(),
    destinationSettings: s.optional(s.lazy(() => captionDestinationSettingsSchema)),
    languageCode: s.optional(s.string()),
    languageDescription: s.optional(s.string()),
    name: s.string(),
    captionDashRoles: s.optional(s.array(s.lazy(() => captionDashRoleSchema))),
    dvbDashAccessibility: s.optional(s.lazy(() => dvbDashAccessibilityCaptionDescriptionSchema)),
    _keysMap: {
      accessibility: "Accessibility",
      captionSelectorName: "CaptionSelectorName",
      destinationSettings: "DestinationSettings",
      languageCode: "LanguageCode",
      languageDescription: "LanguageDescription",
      name: "Name",
      captionDashRoles: "CaptionDashRoles",
      dvbDashAccessibility: "DvbDashAccessibility",
    },
  },
  { additionalProperties: s.json() },
);
