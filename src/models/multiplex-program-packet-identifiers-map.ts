import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MultiplexProgramPacketIdentifiersMap = {
  audioPids?: number[];
  dvbSubPids?: number[];
  dvbTeletextPid?: number;
  etvPlatformPid?: number;
  etvSignalPid?: number;
  klvDataPids?: number[];
  pcrPid?: number;
  pmtPid?: number;
  privateMetadataPid?: number;
  scte27Pids?: number[];
  scte35Pid?: number;
  timedMetadataPid?: number;
  videoPid?: number;
  aribCaptionsPid?: number;
  dvbTeletextPids?: number[];
  ecmPid?: number;
  smpte2038Pid?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiplexProgramPacketIdentifiersMapSchema: Schema<MultiplexProgramPacketIdentifiersMap> =
  s.object<MultiplexProgramPacketIdentifiersMap>(
    {
      audioPids: s.optional(s.array(s.int())),
      dvbSubPids: s.optional(s.array(s.int())),
      dvbTeletextPid: s.optional(s.int()),
      etvPlatformPid: s.optional(s.int()),
      etvSignalPid: s.optional(s.int()),
      klvDataPids: s.optional(s.array(s.int())),
      pcrPid: s.optional(s.int()),
      pmtPid: s.optional(s.int()),
      privateMetadataPid: s.optional(s.int()),
      scte27Pids: s.optional(s.array(s.int())),
      scte35Pid: s.optional(s.int()),
      timedMetadataPid: s.optional(s.int()),
      videoPid: s.optional(s.int()),
      aribCaptionsPid: s.optional(s.int()),
      dvbTeletextPids: s.optional(s.array(s.int())),
      ecmPid: s.optional(s.int()),
      smpte2038Pid: s.optional(s.int()),
      _keysMap: {
        audioPids: "AudioPids",
        dvbSubPids: "DvbSubPids",
        dvbTeletextPid: "DvbTeletextPid",
        etvPlatformPid: "EtvPlatformPid",
        etvSignalPid: "EtvSignalPid",
        klvDataPids: "KlvDataPids",
        pcrPid: "PcrPid",
        pmtPid: "PmtPid",
        privateMetadataPid: "PrivateMetadataPid",
        scte27Pids: "Scte27Pids",
        scte35Pid: "Scte35Pid",
        timedMetadataPid: "TimedMetadataPid",
        videoPid: "VideoPid",
        aribCaptionsPid: "AribCaptionsPid",
        dvbTeletextPids: "DvbTeletextPids",
        ecmPid: "EcmPid",
        smpte2038Pid: "Smpte2038Pid",
      },
    },
    { additionalProperties: s.json() },
  );
