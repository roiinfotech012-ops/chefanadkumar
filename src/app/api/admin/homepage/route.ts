import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getHomepageData,
  resetHomepageData,
  saveHomepageData,
} from "@/lib/homepage-store";
import { listContactInquiries, testDatabaseConnection } from "@/lib/db";
import type { HomepageData } from "@/lib/homepage-types";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const [data, dbStatus, inquiries] = await Promise.all([
    getHomepageData(),
    testDatabaseConnection(),
    listContactInquiries(50),
  ]);

  return NextResponse.json({
    success: true,
    data,
    dbStatus,
    inquiries,
  });
}

export async function PUT(req: NextRequest) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<HomepageData>;
    const result = await saveHomepageData(body);
    revalidatePath("/");

    return NextResponse.json({
      success: true,
      data: result.data,
      dbSaved: result.dbSaved,
      fileSaved: result.fileSaved,
      dbError: result.dbError,
      message: result.dbSaved
        ? "Homepage saved to PostgreSQL and published live!"
        : "Homepage saved locally and published live (PostgreSQL sync pending when hosted on server).",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to save homepage data.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const result = await resetHomepageData();
  revalidatePath("/");

  return NextResponse.json({
    success: true,
    data: result.data,
    dbSaved: result.dbSaved,
    fileSaved: result.fileSaved,
    message: "Homepage reset to default content.",
  });
}
