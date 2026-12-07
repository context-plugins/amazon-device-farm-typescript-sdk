import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uploadSchema, type Upload } from "./upload.js";

export type CreateUploadResult = {
  upload?: Upload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUploadResultSchema: Schema<CreateUploadResult> = s.object<CreateUploadResult>(
  {
    upload: s.optional(s.lazy(() => uploadSchema)),
  },
  { additionalProperties: s.json() },
);
