import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceProfileSchema, type InstanceProfile } from "./instance-profile.js";

export type ListInstanceProfilesResult = {
  /** An object that contains information about your instance profiles. */
  instanceProfiles?: InstanceProfile[];
  /**
   * An identifier that can be used in the next call to this operation to return the next set of
   * items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstanceProfilesResultSchema: Schema<ListInstanceProfilesResult> =
  s.object<ListInstanceProfilesResult>(
    {
      instanceProfiles: s.optional(s.array(s.lazy(() => instanceProfileSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
