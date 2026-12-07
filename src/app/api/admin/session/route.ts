import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export async function GET() {
  const session = await isAdminAuthenticated();
  return NextResponse.json(session);
}
