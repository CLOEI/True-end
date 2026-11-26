export type PlatformKind = "web" | "tauri";

export interface Platform {
  readonly kind: PlatformKind;
  greet(name: string): Promise<string>;
}
