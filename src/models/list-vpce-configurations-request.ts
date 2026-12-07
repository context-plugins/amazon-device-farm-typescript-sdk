import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListVpceConfigurationsRequest = {
  /**
   * An integer that specifies the maximum number of items you want to return in the API response.
   */
  maxResults?: number;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVpceConfigurationsRequestSchema: Schema<ListVpceConfigurationsRequest> =
  s.object<ListVpceConfigurationsRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
