import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const organizationSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((value) => value || undefined),
});

function toSlug(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: claims, error: authError } = await supabase.auth.getClaims();

  if (authError || !claims.claims) {
    return NextResponse.redirect(new URL("/auth/login", request.url), { status: 303 });
  }

  const formData = await request.formData();
  const parsed = organizationSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
  });

  if (!parsed.success) {
    return NextResponse.redirect(new URL("/dashboard?error=invalid", request.url), { status: 303 });
  }

  const slug = toSlug(parsed.data.slug ?? parsed.data.name);
  if (!slug) {
    return NextResponse.redirect(new URL("/dashboard?error=invalid", request.url), { status: 303 });
  }

  const { error } = await supabase.rpc("create_organization", {
    org_name: parsed.data.name,
    org_slug: slug,
  });

  if (error) {
    return NextResponse.redirect(new URL("/dashboard?error=create", request.url), { status: 303 });
  }

  return NextResponse.redirect(new URL("/dashboard?created=1", request.url), { status: 303 });
}
