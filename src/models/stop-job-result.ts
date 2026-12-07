import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";

export type StopJobResult = {
  job?: Job;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopJobResultSchema: Schema<StopJobResult> = s.object<StopJobResult>(
  {
    job: s.optional(s.lazy(() => jobSchema)),
  },
  { additionalProperties: s.json() },
);
