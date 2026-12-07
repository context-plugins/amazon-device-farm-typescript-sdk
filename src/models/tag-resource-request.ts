import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type TagResourceRequest = {
  /**
   * The Amazon Resource Name (ARN) of the resource or resources to which to add tags. You can
   * associate tags with the following Device Farm resources: PROJECT, TESTGRID_PROJECT, RUN,
   * NETWORK_PROFILE, INSTANCE_PROFILE, DEVICE_INSTANCE, SESSION, DEVICE_POOL, DEVICE, and
   * VPCE_CONFIGURATION.
   */
  resourceArn: string;
  /**
   * The tags to add to the resource. A tag is an array of key-value pairs. Tag keys can have a
   * maximum character length of 128 characters. Tag values can have a maximum length of 256
   * characters.
   */
  tags: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagResourceRequestSchema: Schema<TagResourceRequest> = s.object<TagResourceRequest>(
  {
    resourceArn: s.string(),
    tags: s.array(s.lazy(() => tagSchema)),
    _keysMap: {
      resourceArn: "ResourceARN",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
