import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  inputLossActionDropprogramSchema,
  type InputLossActionDropprogram,
} from "./input-loss-action-dropprogram.js";
import {
  timedMetadataId3FrameVariantOukujiSchema,
  type TimedMetadataId3FrameVariantOukuji,
} from "./timed-metadata-id3-frame-variant-oukuji.js";

export type UdpGroupSettingsAwsElementalMediaLiveStartApi = {
  /**
   * Specifies behavior of last resort when input video is lost, and no more backup inputs are
   * available. When dropTs is selected the entire transport stream will stop being emitted. When
   * dropProgram is selected the program can be dropped from the transport stream (and replaced with
   * null packets to meet the TS bitrate requirement). Or, when emitProgram is chosen the transport
   * stream will continue to be produced normally with repeat frames, black frames, or slate frames
   * substituted for the absent input video.
   */
  inputLossAction?: InputLossActionDropprogram;
  /** Indicates ID3 frame that has the timecode. */
  timedMetadataId3Frame?: TimedMetadataId3FrameVariantOukuji;
  /** Timed Metadata interval in seconds. */
  timedMetadataId3Period?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const udpGroupSettingsAwsElementalMediaLiveStartApiSchema: Schema<UdpGroupSettingsAwsElementalMediaLiveStartApi> =
  s.object<UdpGroupSettingsAwsElementalMediaLiveStartApi>(
    {
      inputLossAction: s.optional(s.lazy(() => inputLossActionDropprogramSchema)),
      timedMetadataId3Frame: s.optional(s.lazy(() => timedMetadataId3FrameVariantOukujiSchema)),
      timedMetadataId3Period: s.optional(s.int()),
      _keysMap: {
        inputLossAction: "InputLossAction",
        timedMetadataId3Frame: "TimedMetadataId3Frame",
        timedMetadataId3Period: "TimedMetadataId3Period",
      },
    },
    { additionalProperties: s.json() },
  );
