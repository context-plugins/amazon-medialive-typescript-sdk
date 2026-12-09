import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelEngineVersionResponseSchema,
  type ChannelEngineVersionResponse,
} from "./channel-engine-version-response.js";
import {
  mediaConnectRouterOutputConnectionSchema,
  type MediaConnectRouterOutputConnection,
} from "./media-connect-router-output-connection.js";

export type PipelineDetail = {
  /** The name of the active input attachment currently being ingested by this pipeline. */
  activeInputAttachmentName?: string;
  /**
   * The name of the input switch schedule action that occurred most recently and that resulted in
   * the switch to the current input attachment for this pipeline.
   */
  activeInputSwitchActionName?: string;
  /**
   * The name of the motion graphics activate action that occurred most recently and that resulted
   * in the current graphics URI for this pipeline.
   */
  activeMotionGraphicsActionName?: string;
  /** The current URI being used for HTML5 motion graphics for this pipeline. */
  activeMotionGraphicsUri?: string;
  /** Pipeline ID */
  pipelineId?: string;
  channelEngineVersion?: ChannelEngineVersionResponse;
  /**
   * A map of output names to the MediaConnect Router connection for this pipeline. Only present for
   * channels with MediaConnect Router outputs.
   */
  mediaConnectRouterOutputConnectionMap?: Record<string, MediaConnectRouterOutputConnection>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineDetailSchema: Schema<PipelineDetail> = s.object<PipelineDetail>(
  {
    activeInputAttachmentName: s.optional(s.string()),
    activeInputSwitchActionName: s.optional(s.string()),
    activeMotionGraphicsActionName: s.optional(s.string()),
    activeMotionGraphicsUri: s.optional(s.string()),
    pipelineId: s.optional(s.string()),
    channelEngineVersion: s.optional(s.lazy(() => channelEngineVersionResponseSchema)),
    mediaConnectRouterOutputConnectionMap: s.optional(
      s.record(
        s.string(),
        s.lazy(() => mediaConnectRouterOutputConnectionSchema),
      ),
    ),
    _keysMap: {
      activeInputAttachmentName: "ActiveInputAttachmentName",
      activeInputSwitchActionName: "ActiveInputSwitchActionName",
      activeMotionGraphicsActionName: "ActiveMotionGraphicsActionName",
      activeMotionGraphicsUri: "ActiveMotionGraphicsUri",
      pipelineId: "PipelineId",
      channelEngineVersion: "ChannelEngineVersion",
      mediaConnectRouterOutputConnectionMap: "MediaConnectRouterOutputConnectionMap",
    },
  },
  { additionalProperties: s.json() },
);
