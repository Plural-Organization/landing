import { startAnalytics } from "./lib/analytics";

// Analytics must never keep the page from starting.
try {
  startAnalytics();
} catch (error) {
  console.warn("Analytics did not start", error);
}
