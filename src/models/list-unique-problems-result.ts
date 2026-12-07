import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListUniqueProblemsResult = {
  /**
   * Information about the unique problems. Allowed values include: PENDING PASSED WARNED FAILED
   * SKIPPED ERRORED STOPPED
   */
  uniqueProblems?: Record<string, unknown>;
  /**
   * If the number of items that are returned is significantly large, this is an identifier that is
   * also returned. It can be used in a subsequent call to this operation to return the next set of
   * items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUniqueProblemsResultSchema: Schema<ListUniqueProblemsResult> =
  s.object<ListUniqueProblemsResult>(
    {
      uniqueProblems: s.optional(s.record(s.string(), s.unknown())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
