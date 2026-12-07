import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectSchema, type Project } from "./project.js";

export type UpdateProjectResult = {
  project?: Project;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateProjectResultSchema: Schema<UpdateProjectResult> = s.object<UpdateProjectResult>(
  {
    project: s.optional(s.lazy(() => projectSchema)),
  },
  { additionalProperties: s.json() },
);
