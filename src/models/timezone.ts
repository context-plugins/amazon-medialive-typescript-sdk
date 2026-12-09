import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Choose the timezone for the time stamps in the watermark. If not provided, the timestamps will be
 * in Coordinated Universal Time (UTC)
 */
export const Timezone = {
  AmericaPuertoRico: "AMERICA_PUERTO_RICO",
  UsAlaska: "US_ALASKA",
  UsArizona: "US_ARIZONA",
  UsCentral: "US_CENTRAL",
  UsEastern: "US_EASTERN",
  UsHawaii: "US_HAWAII",
  UsMountain: "US_MOUNTAIN",
  UsPacific: "US_PACIFIC",
  UsSamoa: "US_SAMOA",
  Utc: "UTC",
} as const;
export type Timezone = (typeof Timezone)[keyof typeof Timezone] | (string & {});

export const timezoneSchema: EnumSchema<Timezone> = s.enumOf<Timezone>(Timezone);
