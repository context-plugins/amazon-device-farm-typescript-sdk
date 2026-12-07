import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Return only sessions in this state. */
export const StatusListTestGridSessionsRequest = {
  Active: "ACTIVE",
  Closed: "CLOSED",
  Errored: "ERRORED",
} as const;
export type StatusListTestGridSessionsRequest =
  | (typeof StatusListTestGridSessionsRequest)[keyof typeof StatusListTestGridSessionsRequest]
  | (string & {});

export const statusListTestGridSessionsRequestSchema: EnumSchema<StatusListTestGridSessionsRequest> =
  s.enumOf<StatusListTestGridSessionsRequest>(StatusListTestGridSessionsRequest);
