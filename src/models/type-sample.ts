import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The sample's type. Must be one of the following values: CPU: A CPU sample type. This is expressed
 * as the app processing CPU time (including child processes) as reported by process, as a
 * percentage. MEMORY: A memory usage sample type. This is expressed as the total proportional set
 * size of an app process, in kilobytes. NATIVE_AVG_DRAWTIME NATIVE_FPS NATIVE_FRAMES
 * NATIVE_MAX_DRAWTIME NATIVE_MIN_DRAWTIME OPENGL_AVG_DRAWTIME OPENGL_FPS OPENGL_FRAMES
 * OPENGL_MAX_DRAWTIME OPENGL_MIN_DRAWTIME RX RX_RATE: The total number of bytes per second (TCP and
 * UDP) that are sent, by app process. THREADS: A threa
 */
export const TypeSample = {
  Cpu: "CPU",
  Memory: "MEMORY",
  Threads: "THREADS",
  RxRate: "RX_RATE",
  TxRate: "TX_RATE",
  Rx: "RX",
  Tx: "TX",
  NativeFrames: "NATIVE_FRAMES",
  NativeFps: "NATIVE_FPS",
  NativeMinDrawtime: "NATIVE_MIN_DRAWTIME",
  NativeAvgDrawtime: "NATIVE_AVG_DRAWTIME",
  NativeMaxDrawtime: "NATIVE_MAX_DRAWTIME",
  OpenglFrames: "OPENGL_FRAMES",
  OpenglFps: "OPENGL_FPS",
  OpenglMinDrawtime: "OPENGL_MIN_DRAWTIME",
  OpenglAvgDrawtime: "OPENGL_AVG_DRAWTIME",
  OpenglMaxDrawtime: "OPENGL_MAX_DRAWTIME",
} as const;
export type TypeSample = (typeof TypeSample)[keyof typeof TypeSample] | (string & {});

export const typeSampleSchema: EnumSchema<TypeSample> = s.enumOf<TypeSample>(TypeSample);
