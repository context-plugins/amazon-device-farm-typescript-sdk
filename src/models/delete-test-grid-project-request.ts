import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteTestGridProjectRequest = {
  /** The ARN of the project to delete, from CreateTestGridProject or ListTestGridProjects. */
  projectArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteTestGridProjectRequestSchema: Schema<DeleteTestGridProjectRequest> =
  s.object<DeleteTestGridProjectRequest>(
    {
      projectArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
