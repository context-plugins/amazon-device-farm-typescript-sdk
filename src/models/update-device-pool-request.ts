import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type UpdateDevicePoolRequest = {
  /** The Amazon Resource Name (ARN) of the Device Farm device pool to update. */
  arn: string;
  /** A string that represents the name of the device pool to update. */
  name?: string;
  /** A description of the device pool to update. */
  description?: string;
  /**
   * Represents the rules to modify for the device pool. Updating rules is optional. If you update
   * rules for your request, the update replaces the existing rules.
   */
  rules?: Rule[];
  /**
   * The number of devices that Device Farm can add to your device pool. Device Farm adds devices
   * that are available and that meet the criteria that you assign for the rules parameter.
   * Depending on how many devices meet these constraints, your device pool might contain fewer
   * devices than the value for this parameter. By specifying the maximum number of devices, you can
   * control the costs that you incur by running tests. If you use this parameter in your request,
   * you cannot use the clearMaxDevices parameter in the same request.
   */
  maxDevices?: number;
  /**
   * Sets whether the maxDevices parameter applies to your device pool. If you set this parameter to
   * true, the maxDevices parameter does not apply, and Device Farm does not limit the number of
   * devices that it adds to your device pool. In this case, Device Farm adds all available devices
   * that meet the criteria specified in the rules parameter. If you use this parameter in your
   * request, you cannot use the maxDevices parameter in the same request.
   */
  clearMaxDevices?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDevicePoolRequestSchema: Schema<UpdateDevicePoolRequest> =
  s.object<UpdateDevicePoolRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      rules: s.optional(s.array(s.lazy(() => ruleSchema))),
      maxDevices: s.optional(s.int()),
      clearMaxDevices: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
