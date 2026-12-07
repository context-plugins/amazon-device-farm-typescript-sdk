import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the resource or resources from which to delete tags. You can
   * associate tags with the following Device Farm resources: PROJECT, TESTGRID_PROJECT, RUN,
   * NETWORK_PROFILE, INSTANCE_PROFILE, DEVICE_INSTANCE, SESSION, DEVICE_POOL, DEVICE, and
   * VPCE_CONFIGURATION.
   */
  resourceArn: string;
  /** The keys of the tags to be removed. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagResourceRequestSchema: Schema<UntagResourceRequest> = s.object<UntagResourceRequest>(
  {
    resourceArn: s.string(),
    tagKeys: s.array(s.string()),
    _keysMap: {
      resourceArn: "ResourceARN",
      tagKeys: "TagKeys",
    },
  },
  { additionalProperties: s.json() },
);
