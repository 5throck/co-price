import type { Metadata } from "next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Register | Pricing Mgmt Simulation",
  description: "Create your account for the Pricing Management platform.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
