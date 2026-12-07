import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The run's status. Allowed values include: PENDING PENDING_CONCURRENCY PENDING_DEVICE PROCESSING
 * SCHEDULING PREPARING RUNNING COMPLETED STOPPING
 */
export const StatusRun = {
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
export type StatusRun = (typeof StatusRun)[keyof typeof StatusRun] | (string & {});

export const statusRunSchema: EnumSchema<StatusRun> = s.enumOf<StatusRun>(StatusRun);
