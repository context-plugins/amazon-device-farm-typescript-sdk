import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type CreateDevicePoolRequest = {
  /** The ARN of the project for the device pool. */
  projectArn: string;
  /** The device pool's name. */
  name: string;
  /** The device pool's description. */
  description?: string;
  /** The device pool's rules. */
  rules: Rule[];
  /**
   * The number of devices that Device Farm can add to your device pool. Device Farm adds devices
   * that are available and meet the criteria that you assign for the rules parameter. Depending on
   * how many devices meet these constraints, your device pool might contain fewer devices than the
   * value for this parameter. By specifying the maximum number of devices, you can control the
   * costs that you incur by running tests.
   */
  maxDevices?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDevicePoolRequestSchema: Schema<CreateDevicePoolRequest> =
  s.object<CreateDevicePoolRequest>(
    {
      projectArn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      rules: s.array(s.lazy(() => ruleSchema)),
      maxDevices: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
