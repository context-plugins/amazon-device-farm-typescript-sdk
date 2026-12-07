import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceProfile = {
  /** The Amazon Resource Name (ARN) of the instance profile. */
  arn?: string;
  /**
   * When set to true, Device Farm removes app packages after a test run. The default value is false
   * for private devices.
   */
  packageCleanup?: boolean;
  /**
   * An array of strings containing the list of app packages that should not be cleaned up from the
   * device after a test run completes. The list of packages is considered only if you set
   * packageCleanup to true.
   */
  excludeAppPackagesFromCleanup?: string[];
  /**
   * When set to true, Device Farm reboots the instance after a test run. The default value is true.
   */
  rebootAfterUse?: boolean;
  /** The name of the instance profile. */
  name?: string;
  /** The description of the instance profile. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceProfileSchema: Schema<InstanceProfile> = s.object<InstanceProfile>(
  {
    arn: s.optional(s.string()),
    packageCleanup: s.optional(s.boolean()),
    excludeAppPackagesFromCleanup: s.optional(s.array(s.string())),
    rebootAfterUse: s.optional(s.boolean()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
