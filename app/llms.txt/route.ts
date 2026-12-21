import { fetchProjects } from "@lib/github";
import { buildLlmsTxt } from "@lib/llmsTxt";

export async function GET() {
  const body = buildLlmsTxt(await fetchProjects());

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
