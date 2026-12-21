import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "../route";

vi.mock("next/cache", () => ({ revalidateTag: vi.fn() }));

describe("POST /api/revalidate", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("rejects 'Bearer undefined' when REVALIDATION_SECRET is unset", async () => {
    vi.stubEnv("REVALIDATION_SECRET", undefined);
    const request = new Request("http://localhost/api/revalidate", {
      method: "POST",
      headers: { authorization: "Bearer undefined" },
    });

    expect((await POST(request)).status).toBe(401);
  });
});
