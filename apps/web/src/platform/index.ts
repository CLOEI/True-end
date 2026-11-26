import type { Platform } from "./types";

export const isTauri =
  typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;

let platform: Promise<Platform> | undefined;

export function getPlatform(): Promise<Platform> {
  platform ??= isTauri
    ? import("./tauri").then((m) => m.createTauriPlatform())
    : import("./web").then((m) => m.createWebPlatform());
  return platform;
}

export type { Platform, PlatformKind } from "./types";
