import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MediaPackageOutputDestinationSettings = {
  /**
   * ID of the channel in MediaPackage that is the destination for this output group. You do not
   * need to specify the individual inputs in MediaPackage; MediaLive will handle the connection of
   * the two MediaLive pipelines to the two MediaPackage inputs. The MediaPackage channel and
   * MediaLive channel must be in the same region.
   */
  channelId?: string;
  /**
   * Name of the channel group in MediaPackageV2. Only use if you are sending CMAF Ingest output to
   * a CMAF ingest endpoint on a MediaPackage channel that uses MediaPackage v2.
   */
  channelGroup?: string;
  /**
   * Name of the channel in MediaPackageV2. Only use if you are sending CMAF Ingest output to a CMAF
   * ingest endpoint on a MediaPackage channel that uses MediaPackage v2.
   */
  channelName?: string;
  /**
   * Endpoint 1 or 2 of the channel in MediaPackageV2. Only use if you are sending CMAF Ingest
   * output to a CMAF ingest endpoint on a MediaPackage channel that uses MediaPackage v2.
   */
  channelEndpointId?: string;
  /**
   * Region the channel group and channel are located in for MediaPackageV2. Only use if you are
   * sending CMAF Ingest output to a CMAF ingest endpoint on a MediaPackage channel that uses
   * MediaPackage v2.
   */
  mediaPackageRegionName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mediaPackageOutputDestinationSettingsSchema: Schema<MediaPackageOutputDestinationSettings> =
  s.object<MediaPackageOutputDestinationSettings>(
    {
      channelId: s.optional(s.string()),
      channelGroup: s.optional(s.string()),
      channelName: s.optional(s.string()),
      channelEndpointId: s.optional(s.string()),
      mediaPackageRegionName: s.optional(s.string()),
      _keysMap: {
        channelId: "ChannelId",
        channelGroup: "ChannelGroup",
        channelName: "ChannelName",
        channelEndpointId: "ChannelEndpointId",
        mediaPackageRegionName: "MediaPackageRegionName",
      },
    },
    { additionalProperties: s.json() },
  );
