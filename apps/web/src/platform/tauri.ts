import type { Platform } from "./types";

export function createTauriPlatform(): Platform {
  return {
    kind: "tauri",
    async greet(name) {
      const { invoke } = await import("@tauri-apps/api/core");
      return invoke<string>("greet", { name });
    },
  };
}
