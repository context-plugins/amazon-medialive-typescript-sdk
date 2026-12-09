import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionTypeSrtOutputSettingsSchema,
  type EncryptionTypeSrtOutputSettings,
} from "./encryption-type-srt-output-settings.js";
import { outputLocationRefSchema, type OutputLocationRef } from "./output-location-ref.js";
import { udpContainerSettingsSchema, type UdpContainerSettings } from "./udp-container-settings.js";

export type SrtOutputSettings = {
  /**
   * SRT output buffering in milliseconds. A higher value increases latency through the encoder. But
   * the benefits are that it helps to maintain a constant, low-jitter SRT output, and it
   * accommodates clock recovery, input switching, input disruptions, picture reordering, and so on.
   * Range: 0-10000 milliseconds.
   */
  bufferMsec?: number;
  containerSettings: UdpContainerSettings;
  destination: OutputLocationRef;
  /**
   * The encryption level for the content. Valid values are AES128, AES192, AES256. You and the
   * downstream system should plan how to set this field because the values must not conflict with
   * each other.
   */
  encryptionType?: EncryptionTypeSrtOutputSettings;
  /**
   * The latency value, in milliseconds, that is proposed during the SRT connection handshake. SRT
   * will choose the maximum of the values proposed by the sender and receiver. On the sender side,
   * latency is the amount of time a packet is held to give it a chance to be delivered
   * successfully. On the receiver side, latency is the amount of time the packet is held before
   * delivering to the application, aiding in packet recovery and matching as closely as possible
   * the packet timing of the sender. Range: 40-16000 milliseconds.
   */
  latency?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const srtOutputSettingsSchema: Schema<SrtOutputSettings> = s.object<SrtOutputSettings>(
  {
    bufferMsec: s.optional(s.int()),
    containerSettings: udpContainerSettingsSchema,
    destination: outputLocationRefSchema,
    encryptionType: s.optional(s.lazy(() => encryptionTypeSrtOutputSettingsSchema)),
    latency: s.optional(s.int()),
    _keysMap: {
      bufferMsec: "BufferMsec",
      containerSettings: "ContainerSettings",
      destination: "Destination",
      encryptionType: "EncryptionType",
      latency: "Latency",
    },
  },
  { additionalProperties: s.json() },
);
