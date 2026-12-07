import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSettingsSchema, type AccountSettings } from "./account-settings.js";

export type GetAccountSettingsResult = {
  accountSettings?: AccountSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAccountSettingsResultSchema: Schema<GetAccountSettingsResult> =
  s.object<GetAccountSettingsResult>(
    {
      accountSettings: s.optional(s.lazy(() => accountSettingsSchema)),
    },
    { additionalProperties: s.json() },
  );
