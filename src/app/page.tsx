import { Metadata } from "next";
import SimulationDashboard from "@/components/SimulationDashboard";

export const metadata: Metadata = {
  title: "AIG Dashboard | Pricing Mgmt Simulation",
  description: "Real-time business and cost simulation engine - Performance Dashboard",
};

export default function Home() {
  return (
    <main>
      <SimulationDashboard />
    </main>
  );
}
