import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilitySchema, type Availability } from "./availability.js";
import { cpuSchema, type Cpu } from "./cpu.js";
import { deviceInstanceSchema, type DeviceInstance } from "./device-instance.js";
import { formFactorSchema, type FormFactor } from "./form-factor.js";
import { platformSchema, type Platform } from "./platform.js";
import { resolutionSchema, type Resolution } from "./resolution.js";

export type Device = {
  /** The device's ARN. */
  arn?: string;
  /** The device's display name. */
  name?: string;
  /** The device's manufacturer name. */
  manufacturer?: string;
  /** The device's model name. */
  model?: string;
  /** The device's model ID. */
  modelId?: string;
  /** The device's form factor. Allowed values include: PHONE TABLET */
  formFactor?: FormFactor;
  /** The device's platform. Allowed values include: ANDROID IOS */
  platform?: Platform;
  /** The device's operating system type. */
  os?: string;
  cpu?: Cpu;
  resolution?: Resolution;
  /** The device's heap size, expressed in bytes. */
  heapSize?: number;
  /** The device's total memory size, expressed in bytes. */
  memory?: number;
  /** The device's image name. */
  image?: string;
  /** The device's carrier. */
  carrier?: string;
  /** The device's radio. */
  radio?: string;
  /** Specifies whether remote access has been enabled for the specified device. */
  remoteAccessEnabled?: boolean;
  /**
   * This flag is set to true if remote debugging is enabled for the device. Remote debugging is no
   * longer supported.
   */
  remoteDebugEnabled?: boolean;
  /** The type of fleet to which this device belongs. Possible values are PRIVATE and PUBLIC. */
  fleetType?: string;
  /** The name of the fleet to which this device belongs. */
  fleetName?: string;
  /** The instances that belong to this device. */
  instances?: DeviceInstance[];
  /**
   * Indicates how likely a device is available for a test run. Currently available in the
   * ListDevices and GetDevice API methods.
   */
  availability?: Availability;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deviceSchema: Schema<Device> = s.object<Device>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    manufacturer: s.optional(s.string()),
    model: s.optional(s.string()),
    modelId: s.optional(s.string()),
    formFactor: s.optional(s.lazy(() => formFactorSchema)),
    platform: s.optional(s.lazy(() => platformSchema)),
    os: s.optional(s.string()),
    cpu: s.optional(s.lazy(() => cpuSchema)),
    resolution: s.optional(s.lazy(() => resolutionSchema)),
    heapSize: s.optional(s.int()),
    memory: s.optional(s.int()),
    image: s.optional(s.string()),
    carrier: s.optional(s.string()),
    radio: s.optional(s.string()),
    remoteAccessEnabled: s.optional(s.boolean()),
    remoteDebugEnabled: s.optional(s.boolean()),
    fleetType: s.optional(s.string()),
    fleetName: s.optional(s.string()),
    instances: s.optional(s.array(s.lazy(() => deviceInstanceSchema))),
    availability: s.optional(s.lazy(() => availabilitySchema)),
  },
  { additionalProperties: s.json() },
);
