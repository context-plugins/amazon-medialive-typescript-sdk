import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hlsAutoSelectSchema, type HlsAutoSelect } from "./hls-auto-select.js";
import { hlsDefaultSchema, type HlsDefault } from "./hls-default.js";
import { outputUsageSchema, type OutputUsage } from "./output-usage.js";

export type MediaPackageV2DestinationSettings = {
  /**
   * Applies only to an output that contains audio. If you want to put several audio encodes into
   * one audio rendition group, decide on a name (ID) for the group. Then in every audio output that
   * you want to belong to that group, enter that ID in this field. Note that this information is
   * part of the HLS specification (not the CMAF specification), but if you include it then
   * MediaPackage will include it in the manifest it creates for the video player.
   */
  audioGroupId?: string;
  /**
   * Applies only to an output that contains video, and only if you want to associate one or more
   * audio groups to this video. In this field you assign the groups that you create (in the Group
   * ID fields in the various audio outputs). Enter one group ID, or enter a comma-separated list of
   * group IDs. Note that this information is part of the HLS specification (not the CMAF
   * specification), but if you include it then MediaPackage will include it in the manifest it
   * creates for the video player.
   */
  audioRenditionSets?: string;
  /**
   * Specifies whether MediaPackage should set this output as the auto-select rendition in the HLS
   * manifest. YES means this must be the auto-select. NO means this should never be the
   * auto-select. OMIT means MediaPackage decides what to set on this rendition. When you consider
   * all the renditions, follow these guidelines. You can set zero or one renditions to YES. You can
   * set zero or more renditions to NO, but you can't set all renditions to NO. You can set zero,
   * some, or all to OMIT.
   */
  hlsAutoSelect?: HlsAutoSelect;
  /**
   * Specifies whether MediaPackage should set this output as the default rendition in the HLS
   * manifest. YES means this must be the default. NO means this should never be the default. OMIT
   * means MediaPackage decides what to set on this rendition. When you consider all the renditions,
   * follow these guidelines. You can set zero or one renditions to YES. You can set zero or more
   * renditions to NO, but you can't set all renditions to NO. You can set zero, some, or all to
   * OMIT.
   */
  hlsDefault?: HlsDefault;
  /**
   * List of usage tags declaring how this MediaPackage V2 output is used. Currently these are all
   * multiview-related (multiviewPrimaryView, multiviewSecondaryView, multiviewEqualSizeView) and
   * enable multiview validations and augmentations to help ensure proper multiview configuration
   * and compatibility with MediaPackage. Leave empty (the default) if this output has no multiview
   * role. If any video-carrying MediaPackage V2 output in an output group specifies a multiview
   * value, every video-carrying MediaPackage V2 output in the group must also specify a multiview
   * value; place standalone video outputs i
   */
  outputUsage?: OutputUsage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaPackageV2DestinationSettingsSchema: Schema<MediaPackageV2DestinationSettings> =
  s.object<MediaPackageV2DestinationSettings>(
    {
      audioGroupId: s.optional(s.string()),
      audioRenditionSets: s.optional(s.string()),
      hlsAutoSelect: s.optional(s.lazy(() => hlsAutoSelectSchema)),
      hlsDefault: s.optional(s.lazy(() => hlsDefaultSchema)),
      outputUsage: s.optional(s.array(s.lazy(() => outputUsageSchema))),
      _keysMap: {
        audioGroupId: "AudioGroupId",
        audioRenditionSets: "AudioRenditionSets",
        hlsAutoSelect: "HlsAutoSelect",
        hlsDefault: "HlsDefault",
        outputUsage: "OutputUsage",
      },
    },
    { additionalProperties: s.json() },
  );
