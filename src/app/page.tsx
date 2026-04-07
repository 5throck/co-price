import { Metadata } from "next";
import SimulationDashboard from "@/components/SimulationDashboard";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "AIG Dashboard | Pricing Mgmt Simulation",
  description: "Real-time business and cost simulation engine - Performance Dashboard",
};

export default async function Home({ searchParams }: { searchParams: Promise<{ projectId?: string }> }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const user = session.user as any;
  if (user.role === "ADMIN") {
    redirect("/admin/dashboard");
  }

  const resolvedParams = await searchParams;
  const projectId = resolvedParams.projectId;

  if (!projectId) {
    // Check if user has companies
    const companies = await prisma.company.findMany({
      where: { userId: (session.user as any).id },
      include: { _count: { select: { projects: true } } }
    });

    if (companies.length === 0) {
      redirect("/onboarding");
    } else {
      // If they have companies, let them choose one
      redirect("/companies");
    }
  }

  // Verify project ownership
  const project = await prisma.project.findFirst({
    where: { 
      id: projectId,
      company: { userId: (session.user as any).id }
    }
  });

  if (!project) {
    redirect("/companies");
  }

  return (
    <main>
      <SimulationDashboard initialProjectId={projectId} />
    </main>
  );
}
