import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";
import { typeDevicePoolSchema, type TypeDevicePool } from "./type-device-pool.js";

export type DevicePool = {
  /** The device pool's ARN. */
  arn?: string;
  /** The device pool's name. */
  name?: string;
  /** The device pool's description. */
  description?: string;
  /**
   * The device pool's type. Allowed values include: CURATED: A device pool that is created and
   * managed by AWS Device Farm. PRIVATE: A device pool that is created and managed by the device
   * pool developer.
   */
  type?: TypeDevicePool;
  /** Information about the device pool's rules. */
  rules?: Rule[];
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

export const devicePoolSchema: Schema<DevicePool> = s.object<DevicePool>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeDevicePoolSchema)),
    rules: s.optional(s.array(s.lazy(() => ruleSchema))),
    maxDevices: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
