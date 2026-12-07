import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTestGridProjectRequest = {
  /**
   * The ARN of the Selenium testing project, from either CreateTestGridProject or
   * ListTestGridProjects.
   */
  projectArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTestGridProjectRequestSchema: Schema<GetTestGridProjectRequest> =
  s.object<GetTestGridProjectRequest>(
    {
      projectArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
