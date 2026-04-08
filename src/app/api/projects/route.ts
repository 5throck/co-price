import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if ((session.user as any).status !== "APPROVED") {
      return NextResponse.json({ error: "Account not approved" }, { status: 403 });
    }

    const userId = (session.user as any).id;
    const { companyId, name, industry } = await req.json();

    if (!companyId || !name || !industry) {
      return NextResponse.json(
        { error: "companyId, name, and industry are required" },
        { status: 400 }
      );
    }

    // Verify the company belongs to the authenticated user
    const company = await prisma.company.findFirst({
      where: { id: companyId, userId },
    });

    if (!company) {
      return NextResponse.json({ error: "Company not found" }, { status: 404 });
    }

    const project = await prisma.project.create({
      data: { companyId, name, industry },
    });

    return NextResponse.json(
      { message: "Project created successfully", project },
      { status: 201 }
    );
  } catch (error) {
    console.error("Project creation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if ((session.user as any).status !== "APPROVED") {
      return NextResponse.json({ error: "Account not approved" }, { status: 403 });
    }

    const userId = (session.user as any).id;

    // Access projects through the Company → Project relationship
    const companies = await prisma.company.findMany({
      where: { userId },
      select: { id: true },
    });

    const companyIds = companies.map((c) => c.id);

    const projects = await prisma.project.findMany({
      where: { companyId: { in: companyIds } },
      include: { products: true },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json(projects);
  } catch (error) {
    console.error("Project fetch error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
