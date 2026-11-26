import type { Platform } from "./types";

export function createWebPlatform(): Platform {
  return {
    kind: "web",
    async greet(name) {
      return `Hello, ${name}! (running in the browser)`;
    },
  };
}
