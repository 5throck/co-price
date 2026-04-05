import { Metadata } from "next";
import OnboardingForm from "@/components/onboarding/OnboardingForm";

export const metadata: Metadata = {
  title: "Onboarding | Pricing Mgmt Simulation",
  description: "Set up your virtual company and simulation environment.",
};

export default function OnboardingPage() {
  return <OnboardingForm />;
}
