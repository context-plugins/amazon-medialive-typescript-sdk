import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { klvBehaviorSchema, type KlvBehavior } from "./klv-behavior.js";
import { nielsenId3BehaviorSchema, type NielsenId3Behavior } from "./nielsen-id3-behavior.js";
import { pcrControlSchema, type PcrControl } from "./pcr-control.js";
import { scte35BehaviorSchema, type Scte35Behavior } from "./scte35-behavior.js";
import {
  timedMetadataBehaviorVariantKoncacSchema,
  type TimedMetadataBehaviorVariantKoncac,
} from "./timed-metadata-behavior-variant-koncac.js";

export type M3U8Settings = {
  /** The number of audio frames to insert for each PES packet. */
  audioFramesPerPes?: number;
  /**
   * Packet Identifier (PID) of the elementary audio stream(s) in the transport stream. Multiple
   * values are accepted, and can be entered in ranges and/or by comma separation. Can be entered as
   * decimal or hexadecimal values.
   */
  audioPids?: string;
  /** This parameter is unused and deprecated. */
  ecmPid?: string;
  /**
   * If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input
   * audio and an equivalent ID3 tag will be inserted in the output.
   */
  nielsenId3Behavior?: NielsenId3Behavior;
  /**
   * The number of milliseconds between instances of this table in the output transport stream. A
   * value of \"0\" writes out the PMT once per segment file.
   */
  patInterval?: number;
  /**
   * When set to pcrEveryPesPacket, a Program Clock Reference value is inserted for every Packetized
   * Elementary Stream (PES) header. This parameter is effective only when the PCR PID is the same
   * as the video or audio elementary stream.
   */
  pcrControl?: PcrControl;
  /**
   * Maximum time in milliseconds between Program Clock References (PCRs) inserted into the
   * transport stream.
   */
  pcrPeriod?: number;
  /**
   * Packet Identifier (PID) of the Program Clock Reference (PCR) in the transport stream. When no
   * value is given, the encoder will assign the same value as the Video PID. Can be entered as a
   * decimal or hexadecimal value.
   */
  pcrPid?: string;
  /**
   * The number of milliseconds between instances of this table in the output transport stream. A
   * value of \"0\" writes out the PMT once per segment file.
   */
  pmtInterval?: number;
  /**
   * Packet Identifier (PID) for the Program Map Table (PMT) in the transport stream. Can be entered
   * as a decimal or hexadecimal value.
   */
  pmtPid?: string;
  /** The value of the program number field in the Program Map Table. */
  programNum?: number;
  /** If set to passthrough, passes any SCTE-35 signals from the input source to this output. */
  scte35Behavior?: Scte35Behavior;
  /**
   * Packet Identifier (PID) of the SCTE-35 stream in the transport stream. Can be entered as a
   * decimal or hexadecimal value.
   */
  scte35Pid?: string;
  /**
   * Set to PASSTHROUGH to enable ID3 metadata insertion. To include metadata, you configure other
   * parameters in the output group or individual outputs, or you add an ID3 action to the channel
   * schedule.
   */
  timedMetadataBehavior?: TimedMetadataBehaviorVariantKoncac;
  /**
   * Packet Identifier (PID) of the timed metadata stream in the transport stream. Can be entered as
   * a decimal or hexadecimal value. Valid values are 32 (or 0x20)..8182 (or 0x1ff6).
   */
  timedMetadataPid?: string;
  /** The value of the transport stream ID field in the Program Map Table. */
  transportStreamId?: number;
  /**
   * Packet Identifier (PID) of the elementary video stream in the transport stream. Can be entered
   * as a decimal or hexadecimal value.
   */
  videoPid?: string;
  /** If set to passthrough, passes any KLV data from the input source to this output. */
  klvBehavior?: KlvBehavior;
  /**
   * Packet Identifier (PID) for input source KLV data to this output. Multiple values are accepted,
   * and can be entered in ranges and/or by comma separation. Can be entered as decimal or
   * hexadecimal values. Each PID specified must be in the range of 32 (or 0x20)..8182 (or 0x1ff6).
   */
  klvDataPids?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const m3U8SettingsSchema: Schema<M3U8Settings> = s.object<M3U8Settings>(
  {
    audioFramesPerPes: s.optional(s.int()),
    audioPids: s.optional(s.string()),
    ecmPid: s.optional(s.string()),
    nielsenId3Behavior: s.optional(s.lazy(() => nielsenId3BehaviorSchema)),
    patInterval: s.optional(s.int()),
    pcrControl: s.optional(s.lazy(() => pcrControlSchema)),
    pcrPeriod: s.optional(s.int()),
    pcrPid: s.optional(s.string()),
    pmtInterval: s.optional(s.int()),
    pmtPid: s.optional(s.string()),
    programNum: s.optional(s.int()),
    scte35Behavior: s.optional(s.lazy(() => scte35BehaviorSchema)),
    scte35Pid: s.optional(s.string()),
    timedMetadataBehavior: s.optional(s.lazy(() => timedMetadataBehaviorVariantKoncacSchema)),
    timedMetadataPid: s.optional(s.string()),
    transportStreamId: s.optional(s.int()),
    videoPid: s.optional(s.string()),
    klvBehavior: s.optional(s.lazy(() => klvBehaviorSchema)),
    klvDataPids: s.optional(s.string()),
    _keysMap: {
      audioFramesPerPes: "AudioFramesPerPes",
      audioPids: "AudioPids",
      ecmPid: "EcmPid",
      nielsenId3Behavior: "NielsenId3Behavior",
      patInterval: "PatInterval",
      pcrControl: "PcrControl",
      pcrPeriod: "PcrPeriod",
      pcrPid: "PcrPid",
      pmtInterval: "PmtInterval",
      pmtPid: "PmtPid",
      programNum: "ProgramNum",
      scte35Behavior: "Scte35Behavior",
      scte35Pid: "Scte35Pid",
      timedMetadataBehavior: "TimedMetadataBehavior",
      timedMetadataPid: "TimedMetadataPid",
      transportStreamId: "TransportStreamId",
      videoPid: "VideoPid",
      klvBehavior: "KlvBehavior",
      klvDataPids: "KlvDataPids",
    },
  },
  { additionalProperties: s.json() },
);
