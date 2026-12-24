import "server-only";

export class ConfigError extends Error {}

const read = (name: string) => process.env[name]?.trim() || undefined;

/**
 * Server-side configuration that is the same for every visitor. Nuvion keys are not here: each visitor
 * brings their own on the Settings page, and they live in that visitor's sealed cookie (src/lib/config.ts).
 */
export const env = {
  /** When true, sends are only allowed to saved recipients (the allow list). */
  get sendOnlyToSaved() {
    return read("SEND_ONLY_TO_SAVED") === "true";
  },
};
