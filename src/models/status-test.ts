import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The test's status. Allowed values include: PENDING PENDING_CONCURRENCY PENDING_DEVICE PROCESSING
 * SCHEDULING PREPARING RUNNING COMPLETED STOPPING
 */
export const StatusTest = {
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
export type StatusTest = (typeof StatusTest)[keyof typeof StatusTest] | (string & {});

export const statusTestSchema: EnumSchema<StatusTest> = s.enumOf<StatusTest>(StatusTest);
