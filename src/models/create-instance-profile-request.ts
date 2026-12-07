import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateInstanceProfileRequest = {
  /** The name of your instance profile. */
  name: string;
  /** The description of your instance profile. */
  description?: string;
  /**
   * When set to true, Device Farm removes app packages after a test run. The default value is false
   * for private devices.
   */
  packageCleanup?: boolean;
  /**
   * An array of strings that specifies the list of app packages that should not be cleaned up from
   * the device after a test run. The list of packages is considered only if you set packageCleanup
   * to true.
   */
  excludeAppPackagesFromCleanup?: string[];
  /**
   * When set to true, Device Farm reboots the instance after a test run. The default value is true.
   */
  rebootAfterUse?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstanceProfileRequestSchema: Schema<CreateInstanceProfileRequest> =
  s.object<CreateInstanceProfileRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      packageCleanup: s.optional(s.boolean()),
      excludeAppPackagesFromCleanup: s.optional(s.array(s.string())),
      rebootAfterUse: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
