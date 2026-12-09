import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  absentInputAudioBehaviorSchema,
  type AbsentInputAudioBehavior,
} from "./absent-input-audio-behavior.js";
import { aribCaptionsPidControlSchema, type AribCaptionsPidControl } from "./arib-captions-pid-control.js";
import { aribSchema, type Arib } from "./arib.js";
import { audioBufferModelSchema, type AudioBufferModel } from "./audio-buffer-model.js";
import { audioStreamTypeSchema, type AudioStreamType } from "./audio-stream-type.js";
import { bufferModelSchema, type BufferModel } from "./buffer-model.js";
import { ccDescriptorSchema, type CcDescriptor } from "./cc-descriptor.js";
import { dvbNitSettingsSchema, type DvbNitSettings } from "./dvb-nit-settings.js";
import { dvbSdtSettingsSchema, type DvbSdtSettings } from "./dvb-sdt-settings.js";
import { dvbTdtSettingsSchema, type DvbTdtSettings } from "./dvb-tdt-settings.js";
import { ebifSchema, type Ebif } from "./ebif.js";
import { ebpAudioIntervalSchema, type EbpAudioInterval } from "./ebp-audio-interval.js";
import { ebpPlacementSchema, type EbpPlacement } from "./ebp-placement.js";
import { esRateInPesSchema, type EsRateInPes } from "./es-rate-in-pes.js";
import { klvSchema, type Klv } from "./klv.js";
import { nielsenId3BehaviorSchema, type NielsenId3Behavior } from "./nielsen-id3-behavior.js";
import { pcrControlSchema, type PcrControl } from "./pcr-control.js";
import { rateModeSchema, type RateMode } from "./rate-mode.js";
import { scte35ControlSchema, type Scte35Control } from "./scte35-control.js";
import { segmentationMarkersSchema, type SegmentationMarkers } from "./segmentation-markers.js";
import { segmentationStyleSchema, type SegmentationStyle } from "./segmentation-style.js";
import { timedMetadataBehaviorSchema, type TimedMetadataBehavior } from "./timed-metadata-behavior.js";

export type M2TsSettings = {
  /**
   * When set to drop, output audio streams will be removed from the program if the selected input
   * audio stream is removed from the input. This allows the output audio configuration to
   * dynamically change based on input configuration. If this is set to encodeSilence, all output
   * audio streams will output encoded silence when not connected to an active input stream.
   */
  absentInputAudioBehavior?: AbsentInputAudioBehavior;
  /** When set to enabled, uses ARIB-compliant field muxing and removes video descriptor. */
  arib?: Arib;
  /**
   * Packet Identifier (PID) for ARIB Captions in the transport stream. Can be entered as a decimal
   * or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  aribCaptionsPid?: string;
  /**
   * If set to auto, pid number used for ARIB Captions will be auto-selected from unused pids. If
   * set to useConfigured, ARIB Captions will be on the configured pid number.
   */
  aribCaptionsPidControl?: AribCaptionsPidControl;
  /**
   * When set to dvb, uses DVB buffer model for Dolby Digital audio. When set to atsc, the ATSC
   * model is used.
   */
  audioBufferModel?: AudioBufferModel;
  /** The number of audio frames to insert for each PES packet. */
  audioFramesPerPes?: number;
  /**
   * Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple
   * values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as
   * decimal or hexadecimal values. Each PID specified must be in the range of 32 (or 0x20)..8182
   * (or 0x1ff6).
   */
  audioPids?: string;
  /**
   * When set to atsc, uses stream type = 0x81 for AC3 and stream type = 0x87 for EAC3. When set to
   * dvb, uses stream type = 0x06.
   */
  audioStreamType?: AudioStreamType;
  /**
   * The output bitrate of the transport stream in bits per second. Setting to 0 lets the muxer
   * automatically determine the appropriate bitrate.
   */
  bitrate?: number;
  /**
   * Controls the timing accuracy for output network traffic. Leave as MULTIPLEX to ensure accurate
   * network packet timing. Or set to NONE, which might result in lower latency but will result in
   * more variability in output network packet timing. This variability might cause interruptions,
   * jitter, or bursty behavior in your playback or receiving devices.
   */
  bufferModel?: BufferModel;
  /** When set to enabled, generates captionServiceDescriptor in PMT. */
  ccDescriptor?: CcDescriptor;
  dvbNitSettings?: DvbNitSettings;
  dvbSdtSettings?: DvbSdtSettings;
  /**
   * Packet Identifier (PID) for input source DVB Subtitle data to this output. Multiple values are
   * accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or
   * hexadecimal values. Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).
   */
  dvbSubPids?: string;
  dvbTdtSettings?: DvbTdtSettings;
  /**
   * Packet Identifier (PID) for input source DVB Teletext data to this output. Can be entered as a
   * decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  dvbTeletextPid?: string;
  /** If set to passthrough, passes any EBIF data from the input source to this output. */
  ebif?: Ebif;
  /**
   * When videoAndFixedIntervals is selected, audio EBP markers will be added to partitions 3 and 4.
   * The interval between these additional markers will be fixed, and will be slightly shorter than
   * the video EBP marker interval. Only available when EBP Cablelabs segmentation markers are
   * selected. Partitions 1 and 2 will always follow the video interval.
   */
  ebpAudioInterval?: EbpAudioInterval;
  /**
   * When set, enforces that Encoder Boundary Points do not come within the specified time interval
   * of each other by looking ahead at input video. If another EBP is going to come in within the
   * specified time interval, the current EBP is not emitted, and the segment is "stretched" to the
   * next marker. The lookahead value does not add latency to the system. The Live Event must be
   * configured elsewhere to create sufficient latency to make the lookahead accurate.
   */
  ebpLookaheadMs?: number;
  /**
   * Controls placement of EBP on Audio PIDs. If set to videoAndAudioPids, EBP markers will be
   * placed on the video PID and all audio PIDs. If set to videoPid, EBP markers will be placed on
   * only the video PID.
   */
  ebpPlacement?: EbpPlacement;
  /** This field is unused and deprecated. */
  ecmPid?: string;
  /** Include or exclude the ES Rate field in the PES header. */
  esRateInPes?: EsRateInPes;
  /**
   * Packet Identifier (PID) for input source ETV Platform data to this output. Can be entered as a
   * decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  etvPlatformPid?: string;
  /**
   * Packet Identifier (PID) for input source ETV Signal data to this output. Can be entered as a
   * decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  etvSignalPid?: string;
  /** The length in seconds of each fragment. Only used with EBP markers. */
  fragmentTime?: number;
  /** If set to passthrough, passes any KLV data from the input source to this output. */
  klv?: Klv;
  /**
   * Packet Identifier (PID) for input source KLV data to this output. Multiple values are accepted,
   * and can be entered in ranges and/or by comma separation. Can be entered as decimal or
   * hexadecimal values. Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).
   */
  klvDataPids?: string;
  /**
   * If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input
   * audio and an equivalent ID3 tag will be inserted in the output.
   */
  nielsenId3Behavior?: NielsenId3Behavior;
  /**
   * Value in bits per second of extra null packets to insert into the transport stream. This can be
   * used if a downstream encryption system requires periodic null packets.
   */
  nullPacketBitrate?: number;
  /**
   * The number of milliseconds between instances of this table in the output transport stream.
   * Valid values are 0, 10..1000.
   */
  patInterval?: number;
  /**
   * When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized
   * Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same
   * as the video or audio elementary stream.
   */
  pcrControl?: PcrControl;
  /**
   * Maximum time in milliseconds between Program Clock Reference (PCRs) inserted into the transport
   * stream.
   */
  pcrPeriod?: number;
  /**
   * Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no
   * value is given, the encoder will assign the same value as the Video PID. Can be entered as a
   * decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  pcrPid?: string;
  /**
   * The number of milliseconds between instances of this table in the output transport stream.
   * Valid values are 0, 10..1000.
   */
  pmtInterval?: number;
  /**
   * Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered
   * as a decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  pmtPid?: string;
  /** The value of the program number field in the Program Map Table. */
  programNum?: number;
  /**
   * When vbr, does not insert null packets into transport stream to fill specified bitrate. The
   * bitrate setting acts as the maximum bitrate when vbr is set.
   */
  rateMode?: RateMode;
  /**
   * Packet Identifier (PID) for input source SCTE-27 data to this output. Multiple values are
   * accepted, and can be entered in ranges and/or by comma separation. Can be entered as decimal or
   * hexadecimal values. Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).
   */
  scte27Pids?: string;
  /**
   * SCTE-35 control. Option "none" indicates that a SCTE-35 marker will not be inserted, nor will
   * an IDR be inserted at the SCTE-35 cue point, nor will the segment be segmented. Option
   * "scte35WithoutIdr" indicates that a SCTE-35 marker will be inserted to indicate the cue point,
   * but MediaLive will not insert an IDR on that frame nor will it introduce a new segment boundary
   * there if it wasn't already going to be one (this option is required for use with downstream
   * multiview bitstream stitching workflows). Option "passthrough" indicates that a SCTE-35 marker
   * will be inserted to indicate the cue poin
   */
  scte35Control?: Scte35Control;
  /**
   * Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a
   * decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  scte35Pid?: string;
  /**
   * Inserts segmentation markers at each segmentationTime period. raiSegstart sets the Random
   * Access Indicator bit in the adaptation field. raiAdapt sets the RAI bit and adds the current
   * timecode in the private data bytes. psiSegstart inserts PAT and PMT tables at the start of
   * segments. ebp adds Encoder Boundary Point information to the adaptation field as per OpenCable
   * specification OC-SP-EBP-I01-130118. ebpLegacy adds Encoder Boundary Point information to the
   * adaptation field using a legacy proprietary format.
   */
  segmentationMarkers?: SegmentationMarkers;
  /**
   * The segmentation style parameter controls how segmentation markers are inserted into the
   * transport stream. With avails, it is possible that segments may be truncated, which can
   * influence where future segmentation markers are inserted. When a segmentation style of
   * "resetCadence" is selected and a segment is truncated due to an avail, we will reset the
   * segmentation cadence. This means the subsequent segment will have a duration of
   * $segmentationTime seconds. When a segmentation style of "maintainCadence" is selected and a
   * segment is truncated due to an avail, we will not reset the segmentation ca
   */
  segmentationStyle?: SegmentationStyle;
  /** The length in seconds of each segment. Required unless markers is set to _none_. */
  segmentationTime?: number;
  /** When set to passthrough, timed metadata will be passed through from input to output. */
  timedMetadataBehavior?: TimedMetadataBehavior;
  /**
   * Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as
   * a decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  timedMetadataPid?: string;
  /** The value of the transport stream ID field in the Program Map Table. */
  transportStreamId?: number;
  /**
   * Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered
   * as a decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  videoPid?: string;
  /**
   * Defines the amount SCTE-35 preroll will be increased (in milliseconds) on the output. Preroll
   * is the amount of time between the presence of a SCTE-35 indication in a transport stream and
   * the PTS of the video frame it references. Zero means don't add pullup (it doesn't mean set the
   * preroll to zero). Negative pullup is not supported, which means that you can't make the preroll
   * shorter. Be aware that latency in the output will increase by the pullup amount.
   */
  scte35PrerollPullupMilliseconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const m2TsSettingsSchema: Schema<M2TsSettings> = s.object<M2TsSettings>(
  {
    absentInputAudioBehavior: s.optional(s.lazy(() => absentInputAudioBehaviorSchema)),
    arib: s.optional(s.lazy(() => aribSchema)),
    aribCaptionsPid: s.optional(s.string()),
    aribCaptionsPidControl: s.optional(s.lazy(() => aribCaptionsPidControlSchema)),
    audioBufferModel: s.optional(s.lazy(() => audioBufferModelSchema)),
    audioFramesPerPes: s.optional(s.int()),
    audioPids: s.optional(s.string()),
    audioStreamType: s.optional(s.lazy(() => audioStreamTypeSchema)),
    bitrate: s.optional(s.int()),
    bufferModel: s.optional(s.lazy(() => bufferModelSchema)),
    ccDescriptor: s.optional(s.lazy(() => ccDescriptorSchema)),
    dvbNitSettings: s.optional(s.lazy(() => dvbNitSettingsSchema)),
    dvbSdtSettings: s.optional(s.lazy(() => dvbSdtSettingsSchema)),
    dvbSubPids: s.optional(s.string()),
    dvbTdtSettings: s.optional(s.lazy(() => dvbTdtSettingsSchema)),
    dvbTeletextPid: s.optional(s.string()),
    ebif: s.optional(s.lazy(() => ebifSchema)),
    ebpAudioInterval: s.optional(s.lazy(() => ebpAudioIntervalSchema)),
    ebpLookaheadMs: s.optional(s.int()),
    ebpPlacement: s.optional(s.lazy(() => ebpPlacementSchema)),
    ecmPid: s.optional(s.string()),
    esRateInPes: s.optional(s.lazy(() => esRateInPesSchema)),
    etvPlatformPid: s.optional(s.string()),
    etvSignalPid: s.optional(s.string()),
    fragmentTime: s.optional(s.float64()),
    klv: s.optional(s.lazy(() => klvSchema)),
    klvDataPids: s.optional(s.string()),
    nielsenId3Behavior: s.optional(s.lazy(() => nielsenId3BehaviorSchema)),
    nullPacketBitrate: s.optional(s.float64()),
    patInterval: s.optional(s.int()),
    pcrControl: s.optional(s.lazy(() => pcrControlSchema)),
    pcrPeriod: s.optional(s.int()),
    pcrPid: s.optional(s.string()),
    pmtInterval: s.optional(s.int()),
    pmtPid: s.optional(s.string()),
    programNum: s.optional(s.int()),
    rateMode: s.optional(s.lazy(() => rateModeSchema)),
    scte27Pids: s.optional(s.string()),
    scte35Control: s.optional(s.lazy(() => scte35ControlSchema)),
    scte35Pid: s.optional(s.string()),
    segmentationMarkers: s.optional(s.lazy(() => segmentationMarkersSchema)),
    segmentationStyle: s.optional(s.lazy(() => segmentationStyleSchema)),
    segmentationTime: s.optional(s.float64()),
    timedMetadataBehavior: s.optional(s.lazy(() => timedMetadataBehaviorSchema)),
    timedMetadataPid: s.optional(s.string()),
    transportStreamId: s.optional(s.int()),
    videoPid: s.optional(s.string()),
    scte35PrerollPullupMilliseconds: s.optional(s.float64()),
    _keysMap: {
      absentInputAudioBehavior: "AbsentInputAudioBehavior",
      arib: "Arib",
      aribCaptionsPid: "AribCaptionsPid",
      aribCaptionsPidControl: "AribCaptionsPidControl",
      audioBufferModel: "AudioBufferModel",
      audioFramesPerPes: "AudioFramesPerPes",
      audioPids: "AudioPids",
      audioStreamType: "AudioStreamType",
      bitrate: "Bitrate",
      bufferModel: "BufferModel",
      ccDescriptor: "CcDescriptor",
      dvbNitSettings: "DvbNitSettings",
      dvbSdtSettings: "DvbSdtSettings",
      dvbSubPids: "DvbSubPids",
      dvbTdtSettings: "DvbTdtSettings",
      dvbTeletextPid: "DvbTeletextPid",
      ebif: "Ebif",
      ebpAudioInterval: "EbpAudioInterval",
      ebpLookaheadMs: "EbpLookaheadMs",
      ebpPlacement: "EbpPlacement",
      ecmPid: "EcmPid",
      esRateInPes: "EsRateInPes",
      etvPlatformPid: "EtvPlatformPid",
      etvSignalPid: "EtvSignalPid",
      fragmentTime: "FragmentTime",
      klv: "Klv",
      klvDataPids: "KlvDataPids",
      nielsenId3Behavior: "NielsenId3Behavior",
      nullPacketBitrate: "NullPacketBitrate",
      patInterval: "PatInterval",
      pcrControl: "PcrControl",
      pcrPeriod: "PcrPeriod",
      pcrPid: "PcrPid",
      pmtInterval: "PmtInterval",
      pmtPid: "PmtPid",
      programNum: "ProgramNum",
      rateMode: "RateMode",
      scte27Pids: "Scte27Pids",
      scte35Control: "Scte35Control",
      scte35Pid: "Scte35Pid",
      segmentationMarkers: "SegmentationMarkers",
      segmentationStyle: "SegmentationStyle",
      segmentationTime: "SegmentationTime",
      timedMetadataBehavior: "TimedMetadataBehavior",
      timedMetadataPid: "TimedMetadataPid",
      transportStreamId: "TransportStreamId",
      videoPid: "VideoPid",
      scte35PrerollPullupMilliseconds: "Scte35PrerollPullupMilliseconds",
    },
  },
  { additionalProperties: s.json() },
);
