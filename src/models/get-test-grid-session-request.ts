import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTestGridSessionRequest = {
  /**
   * The ARN for the project that this session belongs to. See CreateTestGridProject and
   * ListTestGridProjects.
   */
  projectArn?: string;
  /** An ID associated with this session. */
  sessionId?: string;
  /** An ARN that uniquely identifies a TestGridSession. */
  sessionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTestGridSessionRequestSchema: Schema<GetTestGridSessionRequest> =
  s.object<GetTestGridSessionRequest>(
    {
      projectArn: s.optional(s.string()),
      sessionId: s.optional(s.string()),
      sessionArn: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
