import { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Login | Pricing Mgmt Simulation",
  description: "Secure login to the AIG Pricing Management platform.",
};

export default function LoginPage() {
  return <LoginForm />;
}
