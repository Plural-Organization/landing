import { startAnalytics } from "./lib/analytics";
import { captureCampaign } from "./lib/campaign";

// Analytics must never keep the page from starting.
try {
  captureCampaign();
  startAnalytics();
} catch (error) {
  console.warn("Analytics did not start", error);
}
