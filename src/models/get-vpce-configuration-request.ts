import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetVpceConfigurationRequest = {
  /** The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to describe. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getVpceConfigurationRequestSchema: Schema<GetVpceConfigurationRequest> =
  s.object<GetVpceConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
