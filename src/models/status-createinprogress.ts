import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusCreateinprogress = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateComplete: "CREATE_COMPLETE",
  CreateFailed: "CREATE_FAILED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateComplete: "UPDATE_COMPLETE",
  UpdateReverted: "UPDATE_REVERTED",
  UpdateFailed: "UPDATE_FAILED",
  Ready: "READY",
  NotReady: "NOT_READY",
} as const;
export type StatusCreateinprogress =
  | (typeof StatusCreateinprogress)[keyof typeof StatusCreateinprogress]
  | (string & {});

export const statusCreateinprogressSchema: EnumSchema<StatusCreateinprogress> =
  s.enumOf<StatusCreateinprogress>(StatusCreateinprogress);
