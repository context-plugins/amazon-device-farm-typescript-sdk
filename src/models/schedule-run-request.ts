import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deviceSelectionConfigurationSchema,
  type DeviceSelectionConfiguration,
} from "./device-selection-configuration.js";
import { executionConfigurationSchema, type ExecutionConfiguration } from "./execution-configuration.js";
import {
  scheduleRunConfigurationSchema,
  type ScheduleRunConfiguration,
} from "./schedule-run-configuration.js";
import { scheduleRunTestSchema, type ScheduleRunTest } from "./schedule-run-test.js";

export type ScheduleRunRequest = {
  /** The ARN of the project for the run to be scheduled. */
  projectArn: string;
  /**
   * The ARN of an application package to run tests against, created with CreateUpload. See
   * ListUploads.
   */
  appArn?: string;
  /** The ARN of the device pool for the run to be scheduled. */
  devicePoolArn?: string;
  deviceSelectionConfiguration?: DeviceSelectionConfiguration;
  /** The name for the run to be scheduled. */
  name?: string;
  test: ScheduleRunTest;
  configuration?: ScheduleRunConfiguration;
  executionConfiguration?: ExecutionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduleRunRequestSchema: Schema<ScheduleRunRequest> = s.object<ScheduleRunRequest>(
  {
    projectArn: s.string(),
    appArn: s.optional(s.string()),
    devicePoolArn: s.optional(s.string()),
    deviceSelectionConfiguration: s.optional(s.lazy(() => deviceSelectionConfigurationSchema)),
    name: s.optional(s.string()),
    test: scheduleRunTestSchema,
    configuration: s.optional(s.lazy(() => scheduleRunConfigurationSchema)),
    executionConfiguration: s.optional(s.lazy(() => executionConfigurationSchema)),
  },
  { additionalProperties: s.json() },
);
