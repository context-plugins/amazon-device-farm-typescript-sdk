import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the session. */
export const StatusTestGridSession = {
  Active: "ACTIVE",
  Closed: "CLOSED",
  Errored: "ERRORED",
} as const;
export type StatusTestGridSession =
  | (typeof StatusTestGridSession)[keyof typeof StatusTestGridSession]
  | (string & {});

export const statusTestGridSessionSchema: EnumSchema<StatusTestGridSession> =
  s.enumOf<StatusTestGridSession>(StatusTestGridSession);
