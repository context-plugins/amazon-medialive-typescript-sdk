import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status = {
  NotDeployed: "NOT_DEPLOYED",
  DryRunDeploymentComplete: "DRY_RUN_DEPLOYMENT_COMPLETE",
  DryRunDeploymentFailed: "DRY_RUN_DEPLOYMENT_FAILED",
  DryRunDeploymentInProgress: "DRY_RUN_DEPLOYMENT_IN_PROGRESS",
  DeploymentComplete: "DEPLOYMENT_COMPLETE",
  DeploymentFailed: "DEPLOYMENT_FAILED",
  DeploymentInProgress: "DEPLOYMENT_IN_PROGRESS",
  DeleteComplete: "DELETE_COMPLETE",
  DeleteFailed: "DELETE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
