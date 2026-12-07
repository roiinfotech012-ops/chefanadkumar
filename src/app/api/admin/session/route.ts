import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await isAdminAuthenticated();
  return NextResponse.json(session, {
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
  });
}
