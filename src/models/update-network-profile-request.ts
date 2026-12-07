import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeCuratedSchema, type TypeCurated } from "./type-curated.js";

export type UpdateNetworkProfileRequest = {
  /**
   * The Amazon Resource Name (ARN) of the project for which you want to update network profile
   * settings.
   */
  arn: string;
  /** The name of the network profile about which you are returning information. */
  name?: string;
  /** The description of the network profile about which you are returning information. */
  description?: string;
  /** The type of network profile to return information about. Valid values are listed here. */
  type?: TypeCurated;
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

export const updateNetworkProfileRequestSchema: Schema<UpdateNetworkProfileRequest> =
  s.object<UpdateNetworkProfileRequest>(
    {
      arn: s.string(),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeCuratedSchema)),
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
