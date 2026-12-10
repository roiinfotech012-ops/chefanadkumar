import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getVideosData,
  resetVideosData,
  saveVideosData,
} from "@/lib/videos-store";
import type { VideoArchivePageData } from "@/lib/videos-types";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const data = await getVideosData();
  return NextResponse.json({ success: true, data });
}

export async function PUT(req: NextRequest) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<VideoArchivePageData>;
    const result = await saveVideosData(body);
    revalidatePath("/video-archive");

    return NextResponse.json({
      success: true,
      data: result.data,
      dbSaved: result.dbSaved,
      fileSaved: result.fileSaved,
      dbError: result.dbError,
      message: result.dbSaved
        ? "Video Archive saved to PostgreSQL and published live!"
        : "Video Archive saved locally and published live (PostgreSQL sync pending when hosted on server).",
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to save Video Archive data.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const result = await resetVideosData();
  revalidatePath("/video-archive");

  return NextResponse.json({
    success: true,
    data: result.data,
    dbSaved: result.dbSaved,
    fileSaved: result.fileSaved,
    message: "Video Archive reset to all 22 default videos.",
  });
}
