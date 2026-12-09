import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  adMarkerRtmpGroupSettingsSchema,
  type AdMarkerRtmpGroupSettings,
} from "./ad-marker-rtmp-group-settings.js";
import { authenticationSchemeSchema, type AuthenticationScheme } from "./authentication-scheme.js";
import { cacheFullBehaviorSchema, type CacheFullBehavior } from "./cache-full-behavior.js";
import { captionDataSchema, type CaptionData } from "./caption-data.js";
import { includeFillerNalUnitsSchema, type IncludeFillerNalUnits } from "./include-filler-nal-units.js";
import {
  inputLossActionRtmpGroupSettingsSchema,
  type InputLossActionRtmpGroupSettings,
} from "./input-loss-action-rtmp-group-settings.js";

export type RtmpGroupSettings = {
  /**
   * Choose the ad marker type for this output group. MediaLive will create a message based on the
   * content of each SCTE-35 message, format it for that marker type, and insert it in the
   * datastream.
   */
  adMarkers?: AdMarkerRtmpGroupSettings[];
  /** Authentication scheme to use when connecting with CDN */
  authenticationScheme?: AuthenticationScheme;
  /**
   * Controls behavior when content cache fills up. If remote origin server stalls the RTMP
   * connection and does not accept content fast enough the 'Media Cache' will fill up. When the
   * cache reaches the duration specified by cacheLength the cache will stop accepting new content.
   * If set to disconnectImmediately, the RTMP output will force a disconnect. Clear the media
   * cache, and reconnect after restartDelay seconds. If set to waitForServer, the RTMP output will
   * wait up to 5 minutes to allow the origin server to begin accepting data again.
   */
  cacheFullBehavior?: CacheFullBehavior;
  /** Cache length, in seconds, is used to calculate buffer size. */
  cacheLength?: number;
  /**
   * Controls the types of data that passes to onCaptionInfo outputs. If set to 'all' then 608 and
   * 708 carried DTVCC data will be passed. If set to 'field1AndField2608' then DTVCC data will be
   * stripped out, but 608 data from both fields will be passed. If set to 'field1608' then only the
   * data carried in 608 from field 1 video will be passed.
   */
  captionData?: CaptionData;
  /**
   * Controls the behavior of this RTMP group if input becomes unavailable. - emitOutput: Emit a
   * slate until input returns. - pauseOutput: Stop transmitting data until input returns. This does
   * not close the underlying RTMP connection.
   */
  inputLossAction?: InputLossActionRtmpGroupSettings;
  /**
   * If a streaming output fails, number of seconds to wait until a restart is initiated. A value of
   * 0 means never restart.
   */
  restartDelay?: number;
  /**
   * Applies only when the rate control mode (in the codec settings) is CBR (constant bit rate).
   * Controls whether the RTMP output stream is padded (with FILL NAL units) in order to achieve a
   * constant bit rate that is truly constant. When there is no padding, the bandwidth varies (up to
   * the bitrate value in the codec settings). We recommend that you choose Auto.
   */
  includeFillerNalUnits?: IncludeFillerNalUnits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rtmpGroupSettingsSchema: Schema<RtmpGroupSettings> = s.object<RtmpGroupSettings>(
  {
    adMarkers: s.optional(s.array(s.lazy(() => adMarkerRtmpGroupSettingsSchema))),
    authenticationScheme: s.optional(s.lazy(() => authenticationSchemeSchema)),
    cacheFullBehavior: s.optional(s.lazy(() => cacheFullBehaviorSchema)),
    cacheLength: s.optional(s.int()),
    captionData: s.optional(s.lazy(() => captionDataSchema)),
    inputLossAction: s.optional(s.lazy(() => inputLossActionRtmpGroupSettingsSchema)),
    restartDelay: s.optional(s.int()),
    includeFillerNalUnits: s.optional(s.lazy(() => includeFillerNalUnitsSchema)),
    _keysMap: {
      adMarkers: "AdMarkers",
      authenticationScheme: "AuthenticationScheme",
      cacheFullBehavior: "CacheFullBehavior",
      cacheLength: "CacheLength",
      captionData: "CaptionData",
      inputLossAction: "InputLossAction",
      restartDelay: "RestartDelay",
      includeFillerNalUnits: "IncludeFillerNalUnits",
    },
  },
  { additionalProperties: s.json() },
);
