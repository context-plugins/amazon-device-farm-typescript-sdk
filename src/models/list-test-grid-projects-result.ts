import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testGridProjectSchema, type TestGridProject } from "./test-grid-project.js";

export type ListTestGridProjectsResult = {
  /** The list of TestGridProjects, based on a ListTestGridProjectsRequest. */
  testGridProjects?: TestGridProject[];
  /**
   * Used for pagination. Pass into ListTestGridProjects to get more results in a paginated request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTestGridProjectsResultSchema: Schema<ListTestGridProjectsResult> =
  s.object<ListTestGridProjectsResult>(
    {
      testGridProjects: s.optional(s.array(s.lazy(() => testGridProjectSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
