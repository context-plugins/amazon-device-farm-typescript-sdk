import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateUploadRequest = {
  /** The Amazon Resource Name (ARN) of the uploaded test spec. */
  arn: string;
  /**
   * The upload's test spec file name. The name must not contain any forward slashes (/). The test
   * spec file name must end with the .yaml or .yml file extension.
   */
  name?: string;
  /** The upload's content type (for example, application/x-yaml). */
  contentType?: string;
  /** Set to true if the YAML file has changed and must be updated. Otherwise, set to false. */
  editContent?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateUploadRequestSchema: Schema<UpdateUploadRequest> = s.object<UpdateUploadRequest>(
  {
    arn: s.string(),
    name: s.optional(s.string()),
    contentType: s.optional(s.string()),
    editContent: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
