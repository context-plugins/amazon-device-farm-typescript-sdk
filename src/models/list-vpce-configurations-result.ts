import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { vpceConfigurationSchema, type VpceConfiguration } from "./vpce-configuration.js";

export type ListVpceConfigurationsResult = {
  /**
   * An array of VPCEConfiguration objects that contain information about your VPC endpoint
   * configuration.
   */
  vpceConfigurations?: VpceConfiguration[];
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listVpceConfigurationsResultSchema: Schema<ListVpceConfigurationsResult> =
  s.object<ListVpceConfigurationsResult>(
    {
      vpceConfigurations: s.optional(s.array(s.lazy(() => vpceConfigurationSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
