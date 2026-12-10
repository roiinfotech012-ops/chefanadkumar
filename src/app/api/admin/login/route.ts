import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminCredentials,
} from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { username?: string; password?: string };
    const { username, password } = getAdminCredentials();

    if (
      (body.username || "").trim().toLowerCase() !== username.toLowerCase() ||
      (body.password || "").trim() !== password
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid admin username or password." },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(username);
    const res = NextResponse.json(
      {
        success: true,
        username,
        token,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );

    // Only set Secure flag when the client's actual browser request is over HTTPS
    const forwardedProto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
    const origin = req.headers.get("origin") || req.headers.get("referer") || "";
    const isBrowserHttps =
      origin.startsWith("https://") ||
      (origin === "" && (forwardedProto === "https" || req.nextUrl.protocol === "https:"));

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isBrowserHttps,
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
