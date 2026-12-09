import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  absentInputAudioBehaviorSchema,
  type AbsentInputAudioBehavior,
} from "./absent-input-audio-behavior.js";
import { aribSchema, type Arib } from "./arib.js";
import { audioBufferModelSchema, type AudioBufferModel } from "./audio-buffer-model.js";
import { audioStreamTypeSchema, type AudioStreamType } from "./audio-stream-type.js";
import { ccDescriptorSchema, type CcDescriptor } from "./cc-descriptor.js";
import { ebifSchema, type Ebif } from "./ebif.js";
import { esRateInPesSchema, type EsRateInPes } from "./es-rate-in-pes.js";
import { klvSchema, type Klv } from "./klv.js";
import { nielsenId3BehaviorSchema, type NielsenId3Behavior } from "./nielsen-id3-behavior.js";
import { pcrControlSchema, type PcrControl } from "./pcr-control.js";
import { scte35ControlSchema, type Scte35Control } from "./scte35-control.js";

export type MultiplexM2TsSettings = {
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
   * When set to dvb, uses DVB buffer model for Dolby Digital audio. When set to atsc, the ATSC
   * model is used.
   */
  audioBufferModel?: AudioBufferModel;
  /** The number of audio frames to insert for each PES packet. */
  audioFramesPerPes?: number;
  /**
   * When set to atsc, uses stream type = 0x81 for AC3 and stream type = 0x87 for EAC3. When set to
   * dvb, uses stream type = 0x06.
   */
  audioStreamType?: AudioStreamType;
  /** When set to enabled, generates captionServiceDescriptor in PMT. */
  ccDescriptor?: CcDescriptor;
  /** If set to passthrough, passes any EBIF data from the input source to this output. */
  ebif?: Ebif;
  /** Include or exclude the ES Rate field in the PES header. */
  esRateInPes?: EsRateInPes;
  /** If set to passthrough, passes any KLV data from the input source to this output. */
  klv?: Klv;
  /**
   * If set to passthrough, Nielsen inaudible tones for media tracking will be detected in the input
   * audio and an equivalent ID3 tag will be inserted in the output.
   */
  nielsenId3Behavior?: NielsenId3Behavior;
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

export const multiplexM2TsSettingsSchema: Schema<MultiplexM2TsSettings> = s.object<MultiplexM2TsSettings>(
  {
    absentInputAudioBehavior: s.optional(s.lazy(() => absentInputAudioBehaviorSchema)),
    arib: s.optional(s.lazy(() => aribSchema)),
    audioBufferModel: s.optional(s.lazy(() => audioBufferModelSchema)),
    audioFramesPerPes: s.optional(s.int()),
    audioStreamType: s.optional(s.lazy(() => audioStreamTypeSchema)),
    ccDescriptor: s.optional(s.lazy(() => ccDescriptorSchema)),
    ebif: s.optional(s.lazy(() => ebifSchema)),
    esRateInPes: s.optional(s.lazy(() => esRateInPesSchema)),
    klv: s.optional(s.lazy(() => klvSchema)),
    nielsenId3Behavior: s.optional(s.lazy(() => nielsenId3BehaviorSchema)),
    pcrControl: s.optional(s.lazy(() => pcrControlSchema)),
    pcrPeriod: s.optional(s.int()),
    scte35Control: s.optional(s.lazy(() => scte35ControlSchema)),
    scte35PrerollPullupMilliseconds: s.optional(s.float64()),
    _keysMap: {
      absentInputAudioBehavior: "AbsentInputAudioBehavior",
      arib: "Arib",
      audioBufferModel: "AudioBufferModel",
      audioFramesPerPes: "AudioFramesPerPes",
      audioStreamType: "AudioStreamType",
      ccDescriptor: "CcDescriptor",
      ebif: "Ebif",
      esRateInPes: "EsRateInPes",
      klv: "Klv",
      nielsenId3Behavior: "NielsenId3Behavior",
      pcrControl: "PcrControl",
      pcrPeriod: "PcrPeriod",
      scte35Control: "Scte35Control",
      scte35PrerollPullupMilliseconds: "Scte35PrerollPullupMilliseconds",
    },
  },
  { additionalProperties: s.json() },
);
