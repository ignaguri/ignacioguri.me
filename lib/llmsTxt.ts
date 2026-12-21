import type { Role } from "@lib/data/experience";
import type { PlaygroundApp, Project } from "@lib/types";

import { publishedApps } from "@lib/data/apps";
import { experience, formatPeriod } from "@lib/data/experience";
import { playgroundApps } from "@lib/data/playground";
import { profile, SITE_URL } from "@lib/data/profile";

function formatPositions(role: Role): string {
  return role.positions
    .map((position) => `${position.title} (${formatPeriod(position.from, position.to)})`)
    .join(", ");
}

function playgroundUrl(app: PlaygroundApp): string {
  if (app.kind === "external") {
    return app.href;
  }
  return `${SITE_URL}/playground/${app.slug}`;
}

/** Builds /llms.txt (llmstxt.org format) from the same data the pages render. */
export function buildLlmsTxt(projects: Project[]): string {
  const lines = [
    `# ${profile.name}`,
    "",
    `> ${profile.role} in ${profile.location.city}, ${profile.location.country}. ${profile.intro}`,
    "",
    profile.now,
    "",
    `Stack: ${profile.stack.join(", ")}.`,
    `Languages: ${profile.languages.map((language) => `${language.name} (${language.level})`).join(", ")}.`,
    "",
    "## Experience",
    "",
    ...experience.map(
      (role) =>
        `- [${role.company}](${role.companyUrl}): ${formatPositions(role)}. ${role.summary}`,
    ),
    "",
    "## Apps",
    "",
    ...publishedApps.map((app) => `- [${app.title}](${app.stores.appStore}): ${app.description}`),
    "",
    "## Projects",
    "",
    ...projects.map((project) => {
      const title = project.url ? `[${project.title}](${project.url})` : project.title;
      return `- ${title}: ${project.description}`;
    }),
    "",
    "## Playground",
    "",
    ...playgroundApps.map((app) => `- [${app.title}](${playgroundUrl(app)}): ${app.description}`),
    "",
    "## Contact",
    "",
    `- [GitHub](${profile.socials.github})`,
    `- [LinkedIn](${profile.socials.linkedin})`,
    `- [Email](mailto:${profile.socials.email})`,
    "",
  ];

  return lines.join("\n");
}
