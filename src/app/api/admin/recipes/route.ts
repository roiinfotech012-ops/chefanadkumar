import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getRecipesData,
  resetRecipesData,
  saveRecipesData,
} from "@/lib/recipes-store";
import type { RecipesPageData } from "@/lib/recipes-types";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const data = await getRecipesData();
  return NextResponse.json({ success: true, data });
}

export async function PUT(req: NextRequest) {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Partial<RecipesPageData>;
    const result = await saveRecipesData(body);
    revalidatePath("/recipes");
    revalidatePath("/recipes/[slug]", "page");

    return NextResponse.json({
      success: true,
      data: result.data,
      dbSaved: result.dbSaved,
      fileSaved: result.fileSaved,
      dbError: result.dbError,
      message: result.dbSaved
        ? "Recipes saved to PostgreSQL and published live!"
        : "Recipes saved locally and published live (PostgreSQL sync pending when hosted on server).",
    });
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Failed to save Recipes data.";
    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await isAdminAuthenticated();
  if (!session.authenticated) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const result = await resetRecipesData();
  revalidatePath("/recipes");
  revalidatePath("/recipes/[slug]", "page");

  return NextResponse.json({
    success: true,
    data: result.data,
    dbSaved: result.dbSaved,
    fileSaved: result.fileSaved,
    message: "Recipes reset to default state.",
  });
}
