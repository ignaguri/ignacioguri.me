import { revalidateTag } from "next/cache";

export async function POST(request: Request) {
  const secret = process.env.REVALIDATION_SECRET;
  // Without the guard, a missing secret would accept "Bearer undefined".
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidateTag("github-projects", "max");
  return Response.json({ revalidated: true });
}
