import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSchema, type Job } from "./job.js";

export type ListJobsResult = {
  /** Information about the jobs. */
  jobs?: Job[];
  /**
   * If the number of items that are returned is significantly large, this is an identifier that is
   * also returned. It can be used in a subsequent call to this operation to return the next set of
   * items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobsResultSchema: Schema<ListJobsResult> = s.object<ListJobsResult>(
  {
    jobs: s.optional(s.array(s.lazy(() => jobSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
