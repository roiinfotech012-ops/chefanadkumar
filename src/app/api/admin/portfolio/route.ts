import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getPortfolioData,
  resetPortfolioData,
  savePortfolioData,
} from "@/lib/portfolio-store";
import type { PortfolioPageData } from "@/lib/portfolio-types";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const data = await getPortfolioData();
  return NextResponse.json({ success: true, data });
}

export async function PUT(req: NextRequest) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<PortfolioPageData>;
    const result = await savePortfolioData(body);
    revalidatePath("/portfolio");

    return NextResponse.json({
      success: true,
      data: result.data,
      dbSaved: result.dbSaved,
      fileSaved: result.fileSaved,
      dbError: result.dbError,
      message: result.dbSaved
        ? "Portfolio saved to PostgreSQL and published live!"
        : "Portfolio saved locally and published live (PostgreSQL sync pending when hosted on server).",
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to save Portfolio data.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const result = await resetPortfolioData();
  revalidatePath("/portfolio");

  return NextResponse.json({
    success: true,
    data: result.data,
    dbSaved: result.dbSaved,
    fileSaved: result.fileSaved,
    message: "Portfolio reset to default categories and images.",
  });
}
