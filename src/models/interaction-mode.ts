import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The interaction mode of the remote access session. Changing the interactive mode of remote access
 * sessions is no longer available.
 */
export const InteractionMode = {
  Interactive: "INTERACTIVE",
  NoVideo: "NO_VIDEO",
  VideoOnly: "VIDEO_ONLY",
} as const;
export type InteractionMode = (typeof InteractionMode)[keyof typeof InteractionMode] | (string & {});

export const interactionModeSchema: EnumSchema<InteractionMode> = s.enumOf<InteractionMode>(InteractionMode);
