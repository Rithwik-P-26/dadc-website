import Team from "@/components/Team";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team — DADC | IIT Delhi Abu Dhabi",
  description: "Meet the creative minds behind the Digital Arts and Design Club.",
};

export default function TeamPage() {
  return <Team />;
}
