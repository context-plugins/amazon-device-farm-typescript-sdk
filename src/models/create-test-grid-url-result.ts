import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateTestGridUrlResult = {
  /**
   * A signed URL, expiring in the time specified by the CreateTestGridUrlRequest, to be passed to a
   * RemoteWebDriver.
   */
  url?: string;
  /** The number of seconds the URL stays active from creation. */
  expires?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTestGridUrlResultSchema: Schema<CreateTestGridUrlResult> =
  s.object<CreateTestGridUrlResult>(
    {
      url: s.optional(s.string()),
      expires: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
