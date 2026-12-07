import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trialMinutesSchema, type TrialMinutes } from "./trial-minutes.js";

export type AccountSettings = {
  /** The AWS account number specified in the AccountSettings container. */
  awsAccountNumber?: string;
  /** Returns the unmetered devices you have purchased or want to purchase. */
  unmeteredDevices?: Record<string, number>;
  /** Returns the unmetered remote access devices you have purchased or want to purchase. */
  unmeteredRemoteAccessDevices?: Record<string, number>;
  /** The maximum number of minutes a test run executes before it times out. */
  maxJobTimeoutMinutes?: number;
  trialMinutes?: TrialMinutes;
  /**
   * The maximum number of device slots that the AWS account can purchase. Each maximum is expressed
   * as an offering-id:number pair, where the offering-id represents one of the IDs returned by the
   * ListOfferings command.
   */
  maxSlots?: Record<string, number>;
  /**
   * The default number of minutes (at the account level) a test run executes before it times out.
   * The default value is 150 minutes.
   */
  defaultJobTimeoutMinutes?: number;
  /**
   * When set to true, for private devices, Device Farm does not sign your app again. For public
   * devices, Device Farm always signs your apps again. For more information about how Device Farm
   * re-signs your apps, see Do you modify my app? in the AWS Device Farm FAQs.
   */
  skipAppResign?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountSettingsSchema: Schema<AccountSettings> = s.object<AccountSettings>(
  {
    awsAccountNumber: s.optional(s.string()),
    unmeteredDevices: s.optional(s.record(s.string(), s.int())),
    unmeteredRemoteAccessDevices: s.optional(s.record(s.string(), s.int())),
    maxJobTimeoutMinutes: s.optional(s.int()),
    trialMinutes: s.optional(s.lazy(() => trialMinutesSchema)),
    maxSlots: s.optional(s.record(s.string(), s.int())),
    defaultJobTimeoutMinutes: s.optional(s.int()),
    skipAppResign: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
