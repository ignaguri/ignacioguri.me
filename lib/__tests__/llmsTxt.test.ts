import { describe, expect, it } from "vitest";

import type { Project } from "../types";

import { buildLlmsTxt } from "../llmsTxt";

const privateProject: Project = {
  repo: "secret",
  title: "Secret",
  description: "Private.",
  link: null,
  stars: 0,
  pushedAt: null,
  url: null,
  techs: [],
  isPrivate: true,
};

describe("buildLlmsTxt", () => {
  it("gives every position its own period and leaves private projects unlinked", () => {
    const text = buildLlmsTxt([privateProject]);

    expect(text).toContain("Sr Software Developer (Mar 2020 — Aug 2021)");
    expect(text).toContain("IT Assistant (Mar 2018 — Mar 2019)");
    expect(text).toContain("- Secret: Private.");
  });
});
