import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The upload's status. Must be one of the following values: FAILED INITIALIZED PROCESSING SUCCEEDED
 */
export const StatusUpload = {
  Initialized: "INITIALIZED",
  Processing: "PROCESSING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusUpload = (typeof StatusUpload)[keyof typeof StatusUpload] | (string & {});

export const statusUploadSchema: EnumSchema<StatusUpload> = s.enumOf<StatusUpload>(StatusUpload);
