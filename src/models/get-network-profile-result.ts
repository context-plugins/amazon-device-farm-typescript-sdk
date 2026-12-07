import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkProfileSchema, type NetworkProfile } from "./network-profile.js";

export type GetNetworkProfileResult = {
  networkProfile?: NetworkProfile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getNetworkProfileResultSchema: Schema<GetNetworkProfileResult> =
  s.object<GetNetworkProfileResult>(
    {
      networkProfile: s.optional(s.lazy(() => networkProfileSchema)),
    },
    { additionalProperties: s.json() },
  );
