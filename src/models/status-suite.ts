import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The suite's status. Allowed values include: PENDING PENDING_CONCURRENCY PENDING_DEVICE PROCESSING
 * SCHEDULING PREPARING RUNNING COMPLETED STOPPING
 */
export const StatusSuite = {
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
export type StatusSuite = (typeof StatusSuite)[keyof typeof StatusSuite] | (string & {});

export const statusSuiteSchema: EnumSchema<StatusSuite> = s.enumOf<StatusSuite>(StatusSuite);
