import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeCuratedSchema, type TypeCurated } from "./type-curated.js";

export type ListNetworkProfilesRequest = {
  /** The Amazon Resource Name (ARN) of the project for which you want to list network profiles. */
  arn: string;
  /** The type of network profile to return information about. Valid values are listed here. */
  type?: TypeCurated;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkProfilesRequestSchema: Schema<ListNetworkProfilesRequest> =
  s.object<ListNetworkProfilesRequest>(
    {
      arn: s.string(),
      type: s.optional(s.lazy(() => typeCuratedSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
