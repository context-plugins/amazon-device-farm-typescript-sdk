import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeNetworkProfileSchema, type TypeNetworkProfile } from "./type-network-profile.js";

export type NetworkProfile = {
  /** The Amazon Resource Name (ARN) of the network profile. */
  arn?: string;
  /** The name of the network profile. */
  name?: string;
  /** The description of the network profile. */
  description?: string;
  /** The type of network profile. Valid values are listed here. */
  type?: TypeNetworkProfile;
  /** The data throughput rate in bits per second, as an integer from 0 to 104857600. */
  uplinkBandwidthBits?: number;
  /** The data throughput rate in bits per second, as an integer from 0 to 104857600. */
  downlinkBandwidthBits?: number;
  /** Delay time for all packets to destination in milliseconds as an integer from 0 to 2000. */
  uplinkDelayMs?: number;
  /** Delay time for all packets to destination in milliseconds as an integer from 0 to 2000. */
  downlinkDelayMs?: number;
  /**
   * Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.
   */
  uplinkJitterMs?: number;
  /**
   * Time variation in the delay of received packets in milliseconds as an integer from 0 to 2000.
   */
  downlinkJitterMs?: number;
  /** Proportion of transmitted packets that fail to arrive from 0 to 100 percent. */
  uplinkLossPercent?: number;
  /** Proportion of received packets that fail to arrive from 0 to 100 percent. */
  downlinkLossPercent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkProfileSchema: Schema<NetworkProfile> = s.object<NetworkProfile>(
  {
    arn: s.optional(s.string()),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeNetworkProfileSchema)),
    uplinkBandwidthBits: s.optional(s.int()),
    downlinkBandwidthBits: s.optional(s.int()),
    uplinkDelayMs: s.optional(s.int()),
    downlinkDelayMs: s.optional(s.int()),
    uplinkJitterMs: s.optional(s.int()),
    downlinkJitterMs: s.optional(s.int()),
    uplinkLossPercent: s.optional(s.int()),
    downlinkLossPercent: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
