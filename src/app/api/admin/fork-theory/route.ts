import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getForkTheoryData,
  resetForkTheoryData,
  saveForkTheoryData,
} from "@/lib/fork-theory-store";
import type { ForkTheoryBookData } from "@/lib/fork-theory-types";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const data = await getForkTheoryData();
  return NextResponse.json({ success: true, data });
}

export async function PUT(req: NextRequest) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const body = (await req.json()) as Partial<ForkTheoryBookData>;
    const result = await saveForkTheoryData(body);
    revalidatePath("/fork-theory");

    return NextResponse.json({
      success: true,
      data: result.data,
      dbSaved: result.dbSaved,
      fileSaved: result.fileSaved,
      dbError: result.dbError,
      message: result.dbSaved
        ? "Fork Theory book saved to PostgreSQL and published live!"
        : "Fork Theory book saved locally and published live (PostgreSQL sync pending when hosted on server).",
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to save Fork Theory data.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  const result = await resetForkTheoryData();
  revalidatePath("/fork-theory");

  return NextResponse.json({
    success: true,
    data: result.data,
    dbSaved: result.dbSaved,
    fileSaved: result.fileSaved,
    message: "Fork Theory book reset to default 15-page edition.",
  });
}
