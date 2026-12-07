import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceProfileSchema, type InstanceProfile } from "./instance-profile.js";

export type GetInstanceProfileResult = {
  instanceProfile?: InstanceProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstanceProfileResultSchema: Schema<GetInstanceProfileResult> =
  s.object<GetInstanceProfileResult>(
    {
      instanceProfile: s.optional(s.lazy(() => instanceProfileSchema)),
    },
    { additionalProperties: s.json() },
  );
