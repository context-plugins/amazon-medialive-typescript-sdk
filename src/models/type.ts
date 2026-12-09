import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Type = {
  UdpPush: "UDP_PUSH",
  RtpPush: "RTP_PUSH",
  RtmpPush: "RTMP_PUSH",
  RtmpPull: "RTMP_PULL",
  UrlPull: "URL_PULL",
  Mp4File: "MP4_FILE",
  Mediaconnect: "MEDIACONNECT",
  InputDevice: "INPUT_DEVICE",
  AwsCdi: "AWS_CDI",
  TsFile: "TS_FILE",
  SrtCaller: "SRT_CALLER",
  Multicast: "MULTICAST",
  Smpte2110ReceiverGroup: "SMPTE_2110_RECEIVER_GROUP",
  Sdi: "SDI",
  MediaconnectRouter: "MEDIACONNECT_ROUTER",
  SrtListener: "SRT_LISTENER",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
