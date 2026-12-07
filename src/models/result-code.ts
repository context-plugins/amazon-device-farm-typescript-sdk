import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Supporting field for the result field. Set only if result is SKIPPED. PARSING_FAILED if the
 * result is skipped because of test package parsing failure.
 */
export const ResultCode = {
  ParsingFailed: "PARSING_FAILED",
  VpcEndpointSetupFailed: "VPC_ENDPOINT_SETUP_FAILED",
} as const;
export type ResultCode = (typeof ResultCode)[keyof typeof ResultCode] | (string & {});

export const resultCodeSchema: EnumSchema<ResultCode> = s.enumOf<ResultCode>(ResultCode);
