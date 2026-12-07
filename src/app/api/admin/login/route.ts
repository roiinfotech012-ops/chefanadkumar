import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminCredentials,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    const { username, password } = getAdminCredentials();

    if (body.username !== username || body.password !== password) {
      return NextResponse.json(
        { success: false, message: "Invalid admin username or password." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(username);
    const res = NextResponse.json({
      success: true,
      username,
    });

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production" && req.nextUrl.protocol === "https:",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid login payload." },
      { status: 400 }
    );
  }
}
