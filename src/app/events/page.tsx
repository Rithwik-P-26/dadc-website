import Events from "@/components/Events";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Events — DADC | IIT Delhi Abu Dhabi",
  description: "Workshops, hackathons, and creative events hosted by the Digital Arts and Design Club.",
};

export default function EventsPage() {
  return <Events />;
}
