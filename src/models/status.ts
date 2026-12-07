import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the remote access session. Can be any of the following: PENDING.
 * PENDING_CONCURRENCY. PENDING_DEVICE. PROCESSING. SCHEDULING. PREPARING. RUNNING. COMPLETED.
 * STOPPING.
 */
export const Status = {
  Pending: "PENDING",
  PendingConcurrency: "PENDING_CONCURRENCY",
  PendingDevice: "PENDING_DEVICE",
  Processing: "PROCESSING",
  Scheduling: "SCHEDULING",
  Preparing: "PREPARING",
  Running: "RUNNING",
  Completed: "COMPLETED",
  Stopping: "STOPPING",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
