import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkProfileSchema, type NetworkProfile } from "./network-profile.js";

export type UpdateNetworkProfileResult = {
  networkProfile?: NetworkProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateNetworkProfileResultSchema: Schema<UpdateNetworkProfileResult> =
  s.object<UpdateNetworkProfileResult>(
    {
      networkProfile: s.optional(s.lazy(() => networkProfileSchema)),
    },
    { additionalProperties: s.json() },
  );
