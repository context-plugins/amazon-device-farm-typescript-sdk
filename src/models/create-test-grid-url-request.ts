import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTestGridUrlRequest = {
  /**
   * ARN (from CreateTestGridProject or ListTestGridProjects) to associate with the short-term URL.
   */
  projectArn: string;
  /** Lifetime, in seconds, of the URL. */
  expiresInSeconds: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTestGridUrlRequestSchema: Schema<CreateTestGridUrlRequest> =
  s.object<CreateTestGridUrlRequest>(
    {
      projectArn: s.string(),
      expiresInSeconds: s.int(),
    },
    { additionalProperties: s.json() },
  );
