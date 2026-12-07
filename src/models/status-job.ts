import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The job's status. Allowed values include: PENDING PENDING_CONCURRENCY PENDING_DEVICE PROCESSING
 * SCHEDULING PREPARING RUNNING COMPLETED STOPPING
 */
export const StatusJob = {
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
export type StatusJob = (typeof StatusJob)[keyof typeof StatusJob] | (string & {});

export const statusJobSchema: EnumSchema<StatusJob> = s.enumOf<StatusJob>(StatusJob);
