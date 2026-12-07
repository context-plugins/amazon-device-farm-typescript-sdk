import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRunsRequest = {
  /** The Amazon Resource Name (ARN) of the project for which you want to list runs. */
  arn: string;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRunsRequestSchema: Schema<ListRunsRequest> = s.object<ListRunsRequest>(
  {
    arn: s.string(),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
