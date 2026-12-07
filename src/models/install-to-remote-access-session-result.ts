import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uploadSchema, type Upload } from "./upload.js";

export type InstallToRemoteAccessSessionResult = {
  appUpload?: Upload;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const installToRemoteAccessSessionResultSchema: Schema<InstallToRemoteAccessSessionResult> =
  s.object<InstallToRemoteAccessSessionResult>(
    {
      appUpload: s.optional(s.lazy(() => uploadSchema)),
    },
    { additionalProperties: s.json() },
  );
