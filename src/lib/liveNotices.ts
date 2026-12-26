import { API_URL } from "./api";

/**
 * The server keeps a connection open to each page and says when a notice is posted or deleted.
 * Every list of notices on a page shares that one connection.
 */
const listeners = new Set<() => void>();
let source: EventSource | null = null;

/** Make every list of notices on this page load again. */
export const noticesChanged = () => listeners.forEach((reload) => reload());

function connect() {
  source?.close();
  source = new EventSource(`${API_URL}/api/notices/live`);
  source.addEventListener("notices", noticesChanged);
  // The browser reconnects by itself after a lost connection. Catch up on anything missed meanwhile.
  let lost = false;
  source.addEventListener("error", () => (lost = true));
  source.addEventListener("open", () => {
    if (lost) noticesChanged();
    lost = false;
  });
}

// If the server refused the connection the browser gives up, so try again when the visitor comes back.
function onReturn() {
  if (document.visibilityState !== "visible" || source?.readyState !== EventSource.CLOSED) return;
  connect();
  noticesChanged();
}

export function onNoticesChange(reload: () => void) {
  listeners.add(reload);
  if (!source) {
    connect();
    document.addEventListener("visibilitychange", onReturn);
  }
  return () => {
    listeners.delete(reload);
    if (listeners.size) return;
    source?.close();
    source = null;
    document.removeEventListener("visibilitychange", onReturn);
  };
}
