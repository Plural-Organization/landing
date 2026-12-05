import type { Metadata } from "next";
import UpdatesPage from "@/components/home/UpdatesPage";

export const metadata: Metadata = {
  title: "Updates · Plural",
  description: "Every Plural release, newest first: what changed for the people in the room.",
};

export default function Page() {
  return <UpdatesPage />;
}
