import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { testGridProjectSchema, type TestGridProject } from "./test-grid-project.js";

export type UpdateTestGridProjectResult = {
  testGridProject?: TestGridProject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTestGridProjectResultSchema: Schema<UpdateTestGridProjectResult> =
  s.object<UpdateTestGridProjectResult>(
    {
      testGridProject: s.optional(s.lazy(() => testGridProjectSchema)),
    },
    { additionalProperties: s.json() },
  );
