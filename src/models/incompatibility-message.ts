import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeIncompatibilityMessageSchema,
  type TypeIncompatibilityMessage,
} from "./type-incompatibility-message.js";

export type IncompatibilityMessage = {
  /** A message about the incompatibility. */
  message?: string;
  /**
   * The type of incompatibility. Allowed values include: ARN FORM_FACTOR (for example, phone or
   * tablet) MANUFACTURER PLATFORM (for example, Android or iOS) REMOTE_ACCESS_ENABLED
   * APPIUM_VERSION
   */
  type?: TypeIncompatibilityMessage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incompatibilityMessageSchema: Schema<IncompatibilityMessage> = s.object<IncompatibilityMessage>(
  {
    message: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeIncompatibilityMessageSchema)),
  },
  { additionalProperties: s.json() },
);
