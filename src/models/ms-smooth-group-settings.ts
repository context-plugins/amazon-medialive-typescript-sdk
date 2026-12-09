import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  audioOnlyTimecodeControlSchema,
  type AudioOnlyTimecodeControl,
} from "./audio-only-timecode-control.js";
import { certificateModeSchema, type CertificateMode } from "./certificate-mode.js";
import { eventIdModeSchema, type EventIdMode } from "./event-id-mode.js";
import { eventStopBehaviorSchema, type EventStopBehavior } from "./event-stop-behavior.js";
import { inputLossActionSchema, type InputLossAction } from "./input-loss-action.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";
import { segmentationModeSchema, type SegmentationMode } from "./segmentation-mode.js";
import { sparseTrackTypeSchema, type SparseTrackType } from "./sparse-track-type.js";
import { streamManifestBehaviorSchema, type StreamManifestBehavior } from "./stream-manifest-behavior.js";
import { timestampOffsetModeSchema, type TimestampOffsetMode } from "./timestamp-offset-mode.js";

export type MsSmoothGroupSettings = {
  /** The ID to include in each message in the sparse track. Ignored if sparseTrackType is NONE. */
  acquisitionPointId?: string;
  /**
   * If set to passthrough for an audio-only MS Smooth output, the fragment absolute time will be
   * set to the current timecode. This option does not write timecodes to the audio elementary
   * stream.
   */
  audioOnlyTimecodeControl?: AudioOnlyTimecodeControl;
  /**
   * If set to verifyAuthenticity, verify the https certificate chain to a trusted Certificate
   * Authority (CA). This will cause https outputs to self-signed certificates to fail.
   */
  certificateMode?: CertificateMode;
  /**
   * Number of seconds to wait before retrying connection to the IIS server if the connection is
   * lost. Content will be cached during this time and the cache will be be delivered to the IIS
   * server once the connection is re-established.
   */
  connectionRetryInterval?: number;
  destination: OutputLocationRef;
  /**
   * MS Smooth event ID to be sent to the IIS server. Should only be specified if eventIdMode is set
   * to useConfigured.
   */
  eventId?: string;
  /**
   * Specifies whether or not to send an event ID to the IIS server. If no event ID is sent and the
   * same Live Event is used without changing the publishing point, clients might see cached video
   * from the previous run. Options: - "useConfigured" - use the value provided in eventId -
   * "useTimestamp" - generate and send an event ID based on the current timestamp - "noEventId" -
   * do not send an event ID to the IIS server.
   */
  eventIdMode?: EventIdMode;
  /** When set to sendEos, send EOS signal to IIS server when stopping the event */
  eventStopBehavior?: EventStopBehavior;
  /** Size in seconds of file cache for streaming outputs. */
  filecacheDuration?: number;
  /**
   * Length of mp4 fragments to generate (in seconds). Fragment length must be compatible with GOP
   * size and framerate.
   */
  fragmentLength?: number;
  /** Parameter that control output group behavior on input loss. */
  inputLossAction?: InputLossAction;
  /** Number of retry attempts. */
  numRetries?: number;
  /**
   * Number of seconds before initiating a restart due to output failure, due to exhausting the
   * numRetries on one segment, or exceeding filecacheDuration.
   */
  restartDelay?: number;
  /** useInputSegmentation has been deprecated. The configured segment size is always used. */
  segmentationMode?: SegmentationMode;
  /** Number of milliseconds to delay the output from the second pipeline. */
  sendDelayMs?: number;
  /**
   * Identifies the type of data to place in the sparse track: - SCTE35: Insert SCTE-35 messages
   * from the source content. With each message, insert an IDR frame to start a new segment. -
   * SCTE35_WITHOUT_SEGMENTATION: Insert SCTE-35 messages from the source content. With each
   * message, insert an IDR frame but don't start a new segment. - NONE: Don't generate a sparse
   * track for any outputs in this output group.
   */
  sparseTrackType?: SparseTrackType;
  /**
   * When set to send, send stream manifest so publishing point doesn't start until all streams
   * start.
   */
  streamManifestBehavior?: StreamManifestBehavior;
  /**
   * Timestamp offset for the event. Only used if timestampOffsetMode is set to useConfiguredOffset.
   */
  timestampOffset?: string;
  /**
   * Type of timestamp date offset to use. - useEventStartDate: Use the date the event was started
   * as the offset - useConfiguredOffset: Use an explicitly configured date as the offset
   */
  timestampOffsetMode?: TimestampOffsetMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const msSmoothGroupSettingsSchema: Schema<MsSmoothGroupSettings> = s.object<MsSmoothGroupSettings>(
  {
    acquisitionPointId: s.optional(s.string()),
    audioOnlyTimecodeControl: s.optional(s.lazy(() => audioOnlyTimecodeControlSchema)),
    certificateMode: s.optional(s.lazy(() => certificateModeSchema)),
    connectionRetryInterval: s.optional(s.int()),
    destination: outputLocationRefSchema,
    eventId: s.optional(s.string()),
    eventIdMode: s.optional(s.lazy(() => eventIdModeSchema)),
    eventStopBehavior: s.optional(s.lazy(() => eventStopBehaviorSchema)),
    filecacheDuration: s.optional(s.int()),
    fragmentLength: s.optional(s.int()),
    inputLossAction: s.optional(s.lazy(() => inputLossActionSchema)),
    numRetries: s.optional(s.int()),
    restartDelay: s.optional(s.int()),
    segmentationMode: s.optional(s.lazy(() => segmentationModeSchema)),
    sendDelayMs: s.optional(s.int()),
    sparseTrackType: s.optional(s.lazy(() => sparseTrackTypeSchema)),
    streamManifestBehavior: s.optional(s.lazy(() => streamManifestBehaviorSchema)),
    timestampOffset: s.optional(s.string()),
    timestampOffsetMode: s.optional(s.lazy(() => timestampOffsetModeSchema)),
    _keysMap: {
      acquisitionPointId: "AcquisitionPointId",
      audioOnlyTimecodeControl: "AudioOnlyTimecodeControl",
      certificateMode: "CertificateMode",
      connectionRetryInterval: "ConnectionRetryInterval",
      destination: "Destination",
      eventId: "EventId",
      eventIdMode: "EventIdMode",
      eventStopBehavior: "EventStopBehavior",
      filecacheDuration: "FilecacheDuration",
      fragmentLength: "FragmentLength",
      inputLossAction: "InputLossAction",
      numRetries: "NumRetries",
      restartDelay: "RestartDelay",
      segmentationMode: "SegmentationMode",
      sendDelayMs: "SendDelayMs",
      sparseTrackType: "SparseTrackType",
      streamManifestBehavior: "StreamManifestBehavior",
      timestampOffset: "TimestampOffset",
      timestampOffsetMode: "TimestampOffsetMode",
    },
  },
  { additionalProperties: s.json() },
);
