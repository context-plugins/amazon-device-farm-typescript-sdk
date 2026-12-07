import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpceConfigurationSchema, type VpceConfiguration } from "./vpce-configuration.js";

export type GetVpceConfigurationResult = {
  vpceConfiguration?: VpceConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpceConfigurationResultSchema: Schema<GetVpceConfigurationResult> =
  s.object<GetVpceConfigurationResult>(
    {
      vpceConfiguration: s.optional(s.lazy(() => vpceConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
