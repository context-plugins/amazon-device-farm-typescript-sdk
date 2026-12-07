import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRemoteAccessSessionsRequest = {
  /** The Amazon Resource Name (ARN) of the project about which you are requesting information. */
  arn: string;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRemoteAccessSessionsRequestSchema: Schema<ListRemoteAccessSessionsRequest> =
  s.object<ListRemoteAccessSessionsRequest>(
    {
      arn: s.string(),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
