import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  createRemoteAccessSessionConfigurationSchema,
  type CreateRemoteAccessSessionConfiguration,
} from "./create-remote-access-session-configuration.js";
import { interactionModeSchema, type InteractionMode } from "./interaction-mode.js";

export type CreateRemoteAccessSessionRequest = {
  /**
   * The Amazon Resource Name (ARN) of the project for which you want to create a remote access
   * session.
   */
  projectArn: string;
  /** The ARN of the device for which you want to create a remote access session. */
  deviceArn: string;
  /** The Amazon Resource Name (ARN) of the app to create the remote access session. */
  appArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the device instance for which you want to create a remote
   * access session.
   */
  instanceArn?: string;
  /** The name of the remote access session to create. */
  name?: string;
  configuration?: CreateRemoteAccessSessionConfiguration;
  /**
   * The interaction mode of the remote access session. Changing the interactive mode of remote
   * access sessions is no longer available.
   */
  interactionMode?: InteractionMode;
  /**
   * When set to true, for private devices, Device Farm does not sign your app again. For public
   * devices, Device Farm always signs your apps again. For more information on how Device Farm
   * modifies your uploads during tests, see Do you modify my app?
   */
  skipAppResign?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRemoteAccessSessionRequestSchema: Schema<CreateRemoteAccessSessionRequest> =
  s.object<CreateRemoteAccessSessionRequest>(
    {
      projectArn: s.string(),
      deviceArn: s.string(),
      appArn: s.optional(s.string()),
      instanceArn: s.optional(s.string()),
      name: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => createRemoteAccessSessionConfigurationSchema)),
      interactionMode: s.optional(s.lazy(() => interactionModeSchema)),
      skipAppResign: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
