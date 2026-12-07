import { NextResponse } from "next/server";
import { getSocialData } from "@/lib/social-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getSocialData();
  return NextResponse.json({ success: true, data });
}
