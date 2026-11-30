export function isWebOnly() {
  return process.env.WEB_ONLY === "true"
}

export const workerMessage =
  "AI replies and sandbox desktops are available when you run the app with its local worker."
