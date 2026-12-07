import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeListDevicePoolsRequestSchema,
  type TypeListDevicePoolsRequest,
} from "./type-list-device-pools-request.js";

export type ListDevicePoolsRequest = {
  /** The project ARN. */
  arn: string;
  /**
   * The device pools' type. Allowed values include: CURATED: A device pool that is created and
   * managed by AWS Device Farm. PRIVATE: A device pool that is created and managed by the device
   * pool developer.
   */
  type?: TypeListDevicePoolsRequest;
  /**
   * An identifier that was returned from the previous call to this operation, which can be used to
   * return the next set of items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDevicePoolsRequestSchema: Schema<ListDevicePoolsRequest> = s.object<ListDevicePoolsRequest>(
  {
    arn: s.string(),
    type: s.optional(s.lazy(() => typeListDevicePoolsRequestSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
