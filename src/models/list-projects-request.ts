import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListProjectsRequest = {
  /**
   * Optional. If no Amazon Resource Name (ARN) is specified, then AWS Device Farm returns a list of
   * all projects for the AWS account. You can also specify a project ARN.
   */
  arn?: string;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProjectsRequestSchema: Schema<ListProjectsRequest> = s.object<ListProjectsRequest>(
  {
    arn: s.optional(s.string()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
