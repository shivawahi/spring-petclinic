////////////////////////////////////////////////////////////////////////////////
// PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY
//
// Component: 3Pillar AIRE Build Methodology
// Copyright (c) 2026 3Pillar Global, Inc. All Rights Reserved.
//
// This file contains 3Pillar Pre-Existing Materials.
//
// USE RESTRICTIONS:
// Unauthorized use, reproduction, or distribution is strictly prohibited.
////////////////////////////////////////////////////////////////////////////////

import fs from "fs";
import path from "path";

/**
 * Insert a generated-file marker after YAML frontmatter (or at the top if none).
 * Also rewrites `.ai/agents/` references to `.agents/` so generated copies are
 * self-contained — they reference sibling files in the output tree, not sources.
 *
 * @param {string} content - file content
 * @param {string} sourcePath - relative source path for the marker comment
 * @returns {string} content with marker inserted
 */
export function addGeneratedMarker(content, sourcePath) {
  const marker = `<!-- Generated from ${sourcePath} \u2014 edits here will be overwritten by aire agents sync -->`;

  // Rewrite source-tree references to output-tree references.
  // Blanket replace is safe because the marker (which correctly references
  // the source path) is inserted after this rewriting step.
  const rewritten = content.replaceAll(".ai/agents/", ".agents/");

  if (rewritten.startsWith("---")) {
    const endIdx = rewritten.indexOf("---", 3);
    if (endIdx !== -1) {
      const insertPos = endIdx + 3;
      return (
        rewritten.slice(0, insertPos) +
        "\n" +
        marker +
        rewritten.slice(insertPos)
      );
    }
  }
  return marker + "\n" + rewritten;
}

/**
 * Expand a glob pattern (containing * or **) against a root directory.
 * Returns an array of relative paths. If the pattern has no glob characters,
 * returns [pattern] as-is.
 */
export function expandGlob(rootDir, pattern) {
  if (!pattern.includes("*")) {
    return [pattern];
  }

  const results = [];

  if (pattern.includes("**")) {
    // Double-star: recursive walk from the base directory
    const baseDir = pattern.split("**")[0].replace(/\/$/, "");
    const absBase = path.join(rootDir, baseDir);

    if (!fs.existsSync(absBase) || !fs.statSync(absBase).isDirectory()) {
      return [];
    }

    function walkDir(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walkDir(fullPath);
        } else {
          results.push(path.relative(rootDir, fullPath));
        }
      }
    }

    walkDir(absBase);
  } else {
    // Single star: match files in one directory level
    const dirPart = path.dirname(pattern);
    const filePart = path.basename(pattern);
    const absDir = path.join(rootDir, dirPart);

    if (!fs.existsSync(absDir) || !fs.statSync(absDir).isDirectory()) {
      return [];
    }

    // Convert the glob pattern to a regex (e.g. *.md -> ^.*\.md$)
    const escaped = filePart
      .replace(/[.+^${}()|[\]\\]/g, "\\$&")
      .replace(/\*/g, ".*");
    const regex = new RegExp("^" + escaped + "$");

    const entries = fs.readdirSync(absDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isFile() && regex.test(entry.name)) {
        results.push(path.join(dirPart, entry.name));
      }
    }
  }

  return results;
}

/**
 * Parse TEMPLATE-MANIFEST.md and return files grouped by category.
 * When rootDir is provided, glob patterns (containing * or **) are expanded
 * against that directory. When omitted, raw path strings are returned.
 */
export function parseManifest(manifestPath, rootDir) {
  const content = fs.readFileSync(manifestPath, "utf-8");
  const categories = {};
  let currentCategory = null;
  let inTable = false;

  for (const line of content.split("\n")) {
    const headingMatch = line.match(/^##\s+(.+)/);
    if (headingMatch) {
      const name = headingMatch[1].trim();
      if (["must-sync", "customize", "scaffold-only"].includes(name)) {
        currentCategory = name;
        categories[currentCategory] = [];
        inTable = false;
      } else {
        currentCategory = null;
      }
      continue;
    }

    if (!currentCategory) continue;

    if (/^\|\s*Path/.test(line)) {
      inTable = true;
      continue;
    }
    if (/^\|\s*---/.test(line)) continue;

    if (inTable && /^\|/.test(line)) {
      const filePath = line
        .replace(/^\|\s*/, "")
        .replace(/\s*\|.*/, "")
        .replace(/`/g, "")
        .trim();
      if (filePath) {
        if (rootDir && filePath.includes("*")) {
          const expanded = expandGlob(rootDir, filePath);
          categories[currentCategory].push(...expanded);
        } else {
          categories[currentCategory].push(filePath);
        }
      }
    }
  }

  return categories;
}

/**
 * Parse the agents.md registry content into upstream and local agent arrays.
 */
export function parseAgentRegistry(content) {
  const upstream = [];
  const local = [];
  let section = null; // "upstream" | "local"
  let inTable = false;
  let columns = [];

  for (const line of content.split("\n")) {
    // Detect section headings
    if (/^##\s+Upstream/i.test(line)) {
      section = "upstream";
      inTable = false;
      continue;
    }
    if (/^##\s+Local/i.test(line)) {
      section = "local";
      inTable = false;
      continue;
    }
    // Sub-headings within a section don't change the section
    if (/^###\s/.test(line)) {
      inTable = false;
      continue;
    }

    if (!section) continue;

    // Detect table header row
    if (/^\|.*Agent.*\|/.test(line) && !inTable) {
      columns = line
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);
      inTable = true;
      continue;
    }
    // Skip separator row
    if (inTable && /^\|\s*-/.test(line)) continue;

    // Parse table data rows
    if (inTable && /^\|/.test(line)) {
      const cells = line
        .split("|")
        .map((c) => c.trim())
        .filter((_, i, arr) => i > 0 && i < arr.length); // drop leading/trailing empty splits

      // Skip placeholder rows like "_None yet..."
      if (cells[0] && cells[0].startsWith("_")) continue;

      if (section === "upstream" && cells.length >= 4) {
        upstream.push({
          agent: cells[0].trim(),
          source: cells[1].replace(/`/g, "").trim(),
          status: cells[2].replace(/`/g, "").trim(),
          ideTargets: cells[3]
            .replace(/`/g, "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        });
      } else if (section === "local" && cells.length >= 4) {
        local.push({
          agent: cells[0].trim(),
          source: cells[1].replace(/`/g, "").trim(),
          ideTargets: cells[2]
            .replace(/`/g, "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          scope: cells[3].replace(/`/g, "").trim(),
        });
      }
    } else if (inTable && !/^\|/.test(line)) {
      inTable = false;
    }
  }

  return { upstream, local };
}

/**
 * Rewrite a single agent's Status column in the registry content.
 */
/**
 * Ensure a directory exists, creating it recursively if needed.
 */
export function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * IDE folder mapping — maps IDE key to agent folder path.
 */
export const IDE_FOLDER_MAP = {
  claude: ".claude/agents",
  cursor: ".cursor/agents",
  windsurf: ".windsurf/agents",
  github: ".github/agents",
  antigravity: ".agent/agents",
  kiro: ".kiro/agents",
};

/**
 * Generate IDE-specific configuration files from AIRE Build templates.
 *
 * @param {string} projectRoot - The target project directory
 * @param {string} templateRoot - The AIRE Build template repo root
 * @returns {{ filesWritten: number, sdlcIncluded: boolean }}
 */
export function generateIdeConfigs(projectRoot, templateRoot) {
  let filesWritten = 0;

  // Collapse three or more consecutive newlines to two (one blank line).
  function normalizeBlankLines(str) {
    return str.replace(/\n{3,}/g, "\n\n");
  }

  // ── Read source content ──

  // Security rules: all .md files from security/rules/ (skip README.md and references.md)
  const securityDir = path.join(templateRoot, "security", "rules");
  const securityFiles = fs
    .readdirSync(securityDir)
    .filter(
      (f) => f.endsWith(".md") && f !== "README.md" && f !== "references.md",
    )
    .sort();

  let securityContent = "";
  for (const file of securityFiles) {
    let content = fs.readFileSync(path.join(securityDir, file), "utf-8");
    // Strip YAML frontmatter if present
    if (content.startsWith("---")) {
      const endIdx = content.indexOf("---", 3);
      if (endIdx !== -1) {
        content = content.slice(endIdx + 3).trimStart();
      }
    }
    // trimEnd() prevents \n\n\n when source files already end with \n
    securityContent += content.trimEnd() + "\n\n";
  }
  securityContent = securityContent.trimEnd();

  // Change review
  const changeReviewPath = path.join(
    templateRoot,
    ".ai",
    "rules",
    "change-review.md",
  );
  let changeReviewContent = fs.readFileSync(changeReviewPath, "utf-8");
  // Strip YAML frontmatter if present
  if (changeReviewContent.startsWith("---")) {
    const endIdx = changeReviewContent.indexOf("---", 3);
    if (endIdx !== -1) {
      changeReviewContent = changeReviewContent.slice(endIdx + 3).trimStart();
    }
  }

  // Execution protocol fragment
  const execProtocolPath = path.join(
    templateRoot,
    "templates",
    "fragments",
    "execution-protocol.md",
  );
  let execProtocolContent = fs.readFileSync(execProtocolPath, "utf-8");
  // Strip the source fragment comment
  execProtocolContent = execProtocolContent
    .replace(/<!--.*?-->\n*/s, "")
    .trimStart();

  // Core rules fragment
  const coreRulesPath = path.join(
    templateRoot,
    "templates",
    "fragments",
    "core-rules.md",
  );
  let coreRulesContent = fs.readFileSync(coreRulesPath, "utf-8");
  // Strip the source fragment comment
  coreRulesContent = coreRulesContent.replace(/<!--.*?-->\n*/s, "").trimStart();

  // ── Auto-generate Available Workflows table ──

  const workflowsDir = path.join(templateRoot, "AI-Native-SDLC", "workflows");
  const workflowFiles = fs
    .readdirSync(workflowsDir)
    .filter((f) => f.endsWith(".md"))
    .sort();

  const workflowRows = workflowFiles.map((f) => {
    const name = f.replace(/\.md$/, "");
    const command = name;
    // Special case: aire-project-kickoff also responds to "kickoff"
    const alias = name === "aire-project-kickoff" ? ` or \`kickoff\`` : "";
    return `| \`${command}\`${alias} | \`AI-Native-SDLC/workflows/${f}\` |`;
  });

  const workflowsTable = [
    "| Command | Workflow File |",
    "|---------|---------------|",
    ...workflowRows,
  ].join("\n");

  // Replace the placeholder in execution protocol
  execProtocolContent = execProtocolContent.replace(
    "{{WORKFLOWS_TABLE}}",
    workflowsTable,
  );

  // ── Check whether AI-Native SDLC should be included ──

  let sdlcIncluded = true; // default: include
  const registryPath = path.join(projectRoot, "context-project", "agents.md");

  if (fs.existsSync(registryPath)) {
    const registryContent = fs.readFileSync(registryPath, "utf-8");
    const { upstream } = parseAgentRegistry(registryContent);

    // Check if any SDLC agents (source contains AI-Native-SDLC/) are active
    const sdlcAgents = upstream.filter((a) =>
      a.source.includes("AI-Native-SDLC/"),
    );
    if (sdlcAgents.length > 0) {
      sdlcIncluded = sdlcAgents.some((a) => a.status === "active");
    }
    // If no SDLC agents in registry at all, include by default
  }

  // ── Assemble sections ──

  const generatedHeader =
    "<!-- Generated by aire init/sync — do not edit directly -->";

  const securitySection = `# Security Rules\n\n${securityContent}`;

  const changeReviewSection = changeReviewContent;

  let sdlcSection = "";
  if (sdlcIncluded) {
    sdlcSection = [
      "# AIRE Build — AI-Native SDLC",
      "",
      "> This section activates the AI-Native SDLC agents, workflows, and rulebooks. To disable, delete or rename `AI-Native-SDLC/` — all references below are self-contained in that directory and this file. No other methodology files depend on the AI-Native SDLC being active.",
      "",
      execProtocolContent,
      "",
      "---",
      "",
      coreRulesContent,
    ].join("\n");
  }

  // Full assembled content for copilot-instructions.md
  const fullContent =
    [
      generatedHeader,
      "",
      securitySection,
      "",
      "## Change Review",
      "",
      `When performing, requesting, or discussing change reviews, follow the standards in \`.ai/rules/change-review.md\` and \`methodology/review-culture.md\`.`,
      "",
      changeReviewSection,
      "",
      "---",
      "",
      ...(sdlcIncluded ? [sdlcSection] : []),
    ]
      .join("\n")
      .trimEnd() + "\n";

  // ── Write IDE-specific output files ──

  // Helper: write file only if the parent IDE folder exists
  function writeIfDirExists(relPath, content) {
    const fullPath = path.join(projectRoot, relPath);
    const parentDir = path.dirname(fullPath);
    // Check if the IDE root folder exists (first or second segment of relPath)
    const ideRoot = relPath.split("/")[0];
    const ideRootPath = path.join(projectRoot, ideRoot);
    if (!fs.existsSync(ideRootPath)) return false;

    ensureDir(parentDir);
    fs.writeFileSync(fullPath, normalizeBlankLines(content).trimEnd() + "\n");
    filesWritten++;
    return true;
  }

  // .github/copilot-instructions.md — full assembled content
  writeIfDirExists(".github/copilot-instructions.md", fullContent);

  // Cursor: split into separate .mdc files
  const cursorSecurityFrontmatter = [
    "---",
    "description: Security rules for AIRE Build",
    "globs: []",
    "alwaysApply: true",
    "---",
    "",
  ].join("\n");

  const cursorChangeReviewFrontmatter = [
    "---",
    "description: Change review standards for AIRE Build",
    "globs: []",
    "alwaysApply: true",
    "---",
    "",
  ].join("\n");

  writeIfDirExists(
    ".cursor/rules/security.mdc",
    cursorSecurityFrontmatter + securitySection + "\n",
  );
  writeIfDirExists(
    ".cursor/rules/change-review.mdc",
    cursorChangeReviewFrontmatter + changeReviewSection + "\n",
  );

  if (sdlcIncluded) {
    const cursorSdlcFrontmatter = [
      "---",
      "description: AIRE Build Methodology - System prompt for all agents",
      "globs: []",
      "alwaysApply: true",
      "---",
      "",
    ].join("\n");
    writeIfDirExists(
      ".cursor/rules/ai-native-sdlc.mdc",
      cursorSdlcFrontmatter + sdlcSection + "\n",
    );
  }

  // Windsurf
  writeIfDirExists(".windsurf/rules/security.md", securitySection + "\n");
  writeIfDirExists(
    ".windsurf/rules/change-review.md",
    changeReviewSection + "\n",
  );
  if (sdlcIncluded) {
    writeIfDirExists(".windsurf/rules/aire-sdlc-workflow-runner.md", sdlcSection + "\n");
  }

  // Claude: only write/update the SDLC section with markers
  if (sdlcIncluded) {
    const claudeMdPath = path.join(projectRoot, ".claude", "claude.md");
    const claudeDir = path.join(projectRoot, ".claude");
    if (fs.existsSync(claudeDir)) {
      const startMarker = "<!-- aire:generated:start -->";
      const endMarker = "<!-- aire:generated:end -->";
      const markedContent = `${startMarker}\n${normalizeBlankLines(sdlcSection).trimEnd()}\n${endMarker}`;

      if (fs.existsSync(claudeMdPath)) {
        let existing = fs.readFileSync(claudeMdPath, "utf-8");
        const startIdx = existing.indexOf(startMarker);
        const endIdx = existing.indexOf(endMarker);

        if (startIdx !== -1 && endIdx !== -1) {
          // Replace existing generated section
          existing =
            existing.slice(0, startIdx) +
            markedContent +
            existing.slice(endIdx + endMarker.length);
          fs.writeFileSync(
            claudeMdPath,
            normalizeBlankLines(existing).trimEnd() + "\n",
          );
          filesWritten++;
        } else {
          // Append generated section
          fs.writeFileSync(
            claudeMdPath,
            normalizeBlankLines(
              existing.trimEnd() + "\n\n" + markedContent,
            ).trimEnd() + "\n",
          );
          filesWritten++;
        }
      } else {
        // Create new file
        fs.writeFileSync(claudeMdPath, markedContent + "\n");
        filesWritten++;
      }
    }
  }

  // Antigravity (.agent)
  if (sdlcIncluded) {
    const antigravityFrontmatter = [
      "---",
      "trigger: always_on",
      "description: Instructions for AIRE Build Methodology",
      'globs: "**/*"',
      "---",
      "",
    ].join("\n");
    writeIfDirExists(
      ".agent/rules/ai-native-sdlc.md",
      antigravityFrontmatter + sdlcSection + "\n",
    );
  }

  // Kiro
  if (sdlcIncluded) {
    writeIfDirExists(".kiro/steering/ai-native-sdlc.md", sdlcSection + "\n");
  }

  return { filesWritten, sdlcIncluded };
}

/**
 * Sync agents from the registry to IDE target folders.
 * Reads context-project/agents.md, copies active agents, skips disabled.
 *
 * @param {string} projectRoot - The target project directory
 * @param {string} templateRoot - The AIRE Build template repo root
 * @returns {{ copied: number, skipped: number, missing: number, warnings: string[] }}
 */
export function syncAgentsToIde(projectRoot, templateRoot) {
  const result = { copied: 0, skipped: 0, missing: 0, warnings: [] };

  const registryPath = path.join(projectRoot, "context-project", "agents.md");
  if (!fs.existsSync(registryPath)) {
    return result;
  }

  const registryContent = fs.readFileSync(registryPath, "utf-8");
  const { upstream, local } = parseAgentRegistry(registryContent);

  // Always-on agents — always copied to .agents/ regardless of registry status
  const ALWAYS_ON_AGENTS = ["aire-build", "change-reviewer"];
  const ALWAYS_ON_SKILLS = [
    "aire-agents",
    "pre-review",
    "propose-changes",
    "review-pr",
  ];

  // Copy always-on agents to .agents/ and all IDE folders (with generated marker)
  const alwaysOnFiles = [
    ...ALWAYS_ON_AGENTS.map((name) => ({
      relSource: `.ai/agents/${name}.md`,
      relDest: `${name}.md`,
    })),
    ...ALWAYS_ON_SKILLS.map((name) => ({
      relSource: `.ai/agents/skills/${name}/SKILL.md`,
      relDest: `skills/${name}/SKILL.md`,
    })),
  ];

  for (const { relSource, relDest } of alwaysOnFiles) {
    const sourcePath = path.join(projectRoot, relSource);
    if (!fs.existsSync(sourcePath)) continue;

    const raw = fs.readFileSync(sourcePath, "utf-8");
    const marked = addGeneratedMarker(raw, relSource);

    // Write to cross-tool .agents/
    const crossDest = path.join(projectRoot, ".agents", relDest);
    ensureDir(path.dirname(crossDest));
    fs.writeFileSync(crossDest, marked);

    // Write to every IDE-specific agents folder (only if the IDE root exists)
    for (const ideFolder of Object.values(IDE_FOLDER_MAP)) {
      const ideRootDir = ideFolder.split("/")[0];
      const ideRootPath = path.join(projectRoot, ideRootDir);
      if (!fs.existsSync(ideRootPath)) continue;

      const ideDest = path.join(projectRoot, ideFolder, relDest);
      ensureDir(path.dirname(ideDest));
      fs.writeFileSync(ideDest, marked);
    }
  }

  const allAgents = [
    ...upstream.map((a) => ({ ...a, origin: "upstream" })),
    ...local.map((a) => ({ ...a, status: "active", origin: "local" })),
  ];

  for (const agent of allAgents) {
    if (agent.status !== "active" && agent.status !== "always-on") {
      result.skipped++;
      continue;
    }

    const sourcePath = path.join(projectRoot, agent.source);
    if (!fs.existsSync(sourcePath)) {
      result.missing++;
      continue;
    }

    // Contract validation for local artifact-producer agents
    if (
      agent.origin === "local" &&
      agent.scope &&
      agent.scope.toLowerCase() === "artifact producer"
    ) {
      const sourceContent = fs.readFileSync(sourcePath, "utf-8");
      if (!/^#+\s*AIRE Compatibility Contract/im.test(sourceContent)) {
        result.warnings.push(
          `${agent.agent} — artifact producer missing "AIRE Compatibility Contract" section`,
        );
      }
    }

    const fileName = path.basename(agent.source);
    const raw = fs.readFileSync(sourcePath, "utf-8");
    const marked = addGeneratedMarker(raw, agent.source);

    // Copy to cross-tool .agents/ directory (with generated marker)
    const crossToolDest = path.join(projectRoot, ".agents", fileName);
    ensureDir(path.dirname(crossToolDest));
    fs.writeFileSync(crossToolDest, marked);

    // Copy to IDE-specific folders (with generated marker, only if IDE root exists)
    for (const target of agent.ideTargets) {
      const targetKey = target.toLowerCase();
      const ideFolder = IDE_FOLDER_MAP[targetKey];
      if (!ideFolder) {
        continue;
      }

      const ideRootDir = ideFolder.split("/")[0];
      const ideRootPath = path.join(projectRoot, ideRootDir);
      if (!fs.existsSync(ideRootPath)) continue;

      const destDir = path.join(projectRoot, ideFolder);
      ensureDir(destDir);
      const destPath = path.join(destDir, fileName);
      fs.writeFileSync(destPath, marked);
      result.copied++;
    }
  }

  return result;
}

export function setAgentStatus(content, agentName, newStatus) {
  const lines = content.split("\n");
  const nameLower = agentName.toLowerCase();
  let found = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (
      !/^\|/.test(line) ||
      /^\|\s*-/.test(line) ||
      /^\|\s*Agent\s*\|/.test(line)
    )
      continue;

    const cells = line
      .split("|")
      .map((c) => c.trim())
      .filter((_, idx, arr) => idx > 0 && idx < arr.length);

    if (cells[0] && cells[0].toLowerCase() === nameLower) {
      // Replace the status cell (third column in upstream tables)
      const parts = line.split("|");
      // Find the Status column — it contains `active` or `disabled`
      for (let j = 1; j < parts.length - 1; j++) {
        if (/`(active|disabled|always-on)`/.test(parts[j])) {
          parts[j] = parts[j].replace(
            /`(active|disabled|always-on)`/,
            `\`${newStatus}\``,
          );
          found = true;
          break;
        }
      }
      lines[i] = parts.join("|");
      break;
    }
  }

  return { content: lines.join("\n"), found };
}
