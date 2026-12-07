import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteVpceConfigurationRequest = {
  /** The Amazon Resource Name (ARN) of the VPC endpoint configuration you want to delete. */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteVpceConfigurationRequestSchema: Schema<DeleteVpceConfigurationRequest> =
  s.object<DeleteVpceConfigurationRequest>(
    {
      arn: s.string(),
    },
    { additionalProperties: s.json() },
  );
