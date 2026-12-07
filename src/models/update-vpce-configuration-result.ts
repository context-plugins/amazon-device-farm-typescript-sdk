import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpceConfigurationSchema, type VpceConfiguration } from "./vpce-configuration.js";

export type UpdateVpceConfigurationResult = {
  vpceConfiguration?: VpceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateVpceConfigurationResultSchema: Schema<UpdateVpceConfigurationResult> =
  s.object<UpdateVpceConfigurationResult>(
    {
      vpceConfiguration: s.optional(s.lazy(() => vpceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
