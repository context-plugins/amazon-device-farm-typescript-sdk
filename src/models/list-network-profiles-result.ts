import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkProfileSchema, type NetworkProfile } from "./network-profile.js";

export type ListNetworkProfilesResult = {
  /** A list of the available network profiles. */
  networkProfiles?: NetworkProfile[];
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listNetworkProfilesResultSchema: Schema<ListNetworkProfilesResult> =
  s.object<ListNetworkProfilesResult>(
    {
      networkProfiles: s.optional(s.array(s.lazy(() => networkProfileSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
