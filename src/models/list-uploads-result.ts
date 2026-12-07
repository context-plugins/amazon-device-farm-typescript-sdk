import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uploadSchema, type Upload } from "./upload.js";

export type ListUploadsResult = {
  /** Information about the uploads. */
  uploads?: Upload[];
  /**
   * If the number of items that are returned is significantly large, this is an identifier that is
   * also returned. It can be used in a subsequent call to this operation to return the next set of
   * items in the list.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUploadsResultSchema: Schema<ListUploadsResult> = s.object<ListUploadsResult>(
  {
    uploads: s.optional(s.array(s.lazy(() => uploadSchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
