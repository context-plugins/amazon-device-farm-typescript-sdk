import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateInstanceProfileRequest = {
  /** The Amazon Resource Name (ARN) of the instance profile. */
  arn: string;
  /** The updated name for your instance profile. */
  name?: string;
  /** The updated description for your instance profile. */
  description?: string;
  /**
   * The updated choice for whether you want to specify package cleanup. The default value is false
   * for private devices.
   */
  packageCleanup?: boolean;
  /**
   * An array of strings that specifies the list of app packages that should not be cleaned up from
   * the device after a test run is over. The list of packages is only considered if you set
   * packageCleanup to true.
   */
  excludeAppPackagesFromCleanup?: string[];
  /**
   * The updated choice for whether you want to reboot the device after use. The default value is
   * true.
   */
  rebootAfterUse?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInstanceProfileRequestSchema: Schema<UpdateInstanceProfileRequest> =
  s.object<UpdateInstanceProfileRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      packageCleanup: s.optional(s.boolean()),
      excludeAppPackagesFromCleanup: s.optional(s.array(s.string())),
      rebootAfterUse: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
