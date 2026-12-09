import { startAnalytics, trackClicks } from "./lib/analytics";
import { captureCampaign } from "./lib/campaign";

// Analytics must never keep the page from starting.
try {
  captureCampaign();
  startAnalytics();
  trackClicks();
} catch (error) {
  console.warn("Analytics did not start", error);
}
