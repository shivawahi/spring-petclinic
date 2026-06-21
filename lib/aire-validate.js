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

/**
 * Shared validation library for AIRE Build customize-file sync.
 *
 * Provides sentinel hash parsing, section marker parsing, and comparison
 * logic used by both sync-downstream.mjs (git-based) and bin/aire.js
 * (filesystem-based).
 *
 * All functions are pure — they accept file content as strings and return
 * structured results. Callers handle I/O.
 */

import path from "path";

// ── Regex patterns ──────────────────────────────────────────────────────────

/** Matches `@aire-upstream-base: <hex-hash>` in any comment style. */
const SENTINEL_RE =
  /(?:\/\/|#|<!--)\s*@aire-upstream-base:\s*([0-9a-f]{7,40})\s*(?:-->)?/;

/** Matches `@aire-sync-safe:begin(id)` or `@aire-customize:begin(id)`. */
const SECTION_BEGIN_RE =
  /(?:\/\/|#|<!--)\s*@aire-(sync-safe|customize):begin\(([^)]+)\)\s*(?:-->)?/;

/** Matches `@aire-sync-safe:end(id)` or `@aire-customize:end(id)`. */
const SECTION_END_RE =
  /(?:\/\/|#|<!--)\s*@aire-(sync-safe|customize):end\(([^)]+)\)\s*(?:-->)?/;

// ── Comment style detection ─────────────────────────────────────────────────

const STYLE_MAP = {
  js: "js",
  mjs: "js",
  ts: "js",
  tsx: "js",
  sh: "bash",
  bash: "bash",
  yml: "bash",
  yaml: "bash",
  py: "bash",
  md: "markdown",
};

/**
 * Detect comment style from a file path.
 * @param {string} filepath - file path or name
 * @returns {"js" | "bash" | "markdown"} comment style
 */
export function detectCommentStyle(filepath) {
  const ext = path.extname(filepath).slice(1).toLowerCase();
  return STYLE_MAP[ext] || "js";
}

// ── Sentinel parsing ────────────────────────────────────────────────────────

/**
 * Extract the @aire-upstream-base hash from file content.
 * @param {string} content - file content
 * @returns {string | null} commit hash or null
 */
export function parseSentinelHash(content) {
  const match = SENTINEL_RE.exec(content);
  return match ? match[1] : null;
}

/**
 * Insert or update the @aire-upstream-base sentinel in file content.
 * If a sentinel exists, replaces it. Otherwise inserts after the legal header.
 * @param {string} content - file content
 * @param {string} hash - commit hash to set
 * @param {"js" | "bash" | "markdown"} style - comment style
 * @returns {string} updated content
 */
export function setSentinelHash(content, hash, style) {
  const marker = formatSentinel(hash, style);

  // Replace existing sentinel
  if (SENTINEL_RE.test(content)) {
    return content.replace(SENTINEL_RE, marker);
  }

  // Insert after legal header block
  const lines = content.split("\n");
  const insertIdx = findHeaderEnd(lines, style);
  lines.splice(insertIdx, 0, marker);
  return lines.join("\n");
}

/**
 * Format a sentinel marker line.
 * @param {string} hash
 * @param {"js" | "bash" | "markdown"} style
 * @returns {string}
 */
function formatSentinel(hash, style) {
  switch (style) {
    case "bash":
      return `# @aire-upstream-base: ${hash}`;
    case "markdown":
      return `<!-- @aire-upstream-base: ${hash} -->`;
    default:
      return `// @aire-upstream-base: ${hash}`;
  }
}

/**
 * Find the line index after the legal header block.
 * Looks for the closing line of the standard header comment block.
 *
 * Only scans the first 20 lines — current AIRE Build header templates are
 * 10–12 lines. If a file has a header longer than 20 lines, the sentinel
 * will be inserted at the fallback position (line 0 or after shebang).
 *
 * @param {string[]} lines
 * @param {"js" | "bash" | "markdown"} style
 * @returns {number} insertion index
 */
function findHeaderEnd(lines, style) {
  // Look for closing pattern of the legal header.
  // Track whether we've seen the opening border so we return after the closing one.
  let seenBorder = false;
  for (let i = 0; i < Math.min(lines.length, 20); i++) {
    const line = lines[i];
    if (
      (style === "js" && /^\/\/\/\/\/\/\/\/\/\/\/\/\/\/\/\//.test(line)) ||
      (style === "bash" && /^#{10,}/.test(line))
    ) {
      if (seenBorder) return i + 1; // closing border
      seenBorder = true; // opening border
    }
    if (style === "markdown" && line === "---" && i > 0) {
      // End of YAML frontmatter
      const beforeIdx = lines.indexOf("---");
      if (beforeIdx < i) return i + 1;
    }
  }
  // Fallback: insert at line 1 (or after shebang)
  if (lines[0]?.startsWith("#!")) return 1;
  return 0;
}

// ── Section parsing ─────────────────────────────────────────────────────────

/**
 * @typedef {Object} Section
 * @property {string} id - section identifier from begin(id)
 * @property {"sync-safe" | "customize"} type
 * @property {string} content - text between begin/end markers (trimmed)
 * @property {number} startLine - 0-based line of begin marker
 * @property {number} endLine - 0-based line of end marker
 */

/**
 * Parse all @aire-sync-safe and @aire-customize sections from file content.
 * @param {string} content - file content
 * @returns {Map<string, Section>} map of section ID → Section
 */
export function parseSections(content) {
  const lines = content.split("\n");
  /** @type {Map<string, Section>} */
  const sections = new Map();
  /** @type {Map<string, {type: string, startLine: number}>} */
  const open = new Map();

  for (let i = 0; i < lines.length; i++) {
    const beginMatch = SECTION_BEGIN_RE.exec(lines[i]);
    if (beginMatch) {
      const [, type, id] = beginMatch;
      open.set(id, { type, startLine: i });
      continue;
    }

    const endMatch = SECTION_END_RE.exec(lines[i]);
    if (endMatch) {
      const [, , id] = endMatch;
      const start = open.get(id);
      if (start) {
        const sectionContent = lines
          .slice(start.startLine + 1, i)
          .join("\n")
          .trim();
        sections.set(id, {
          id,
          type: start.type,
          content: sectionContent,
          startLine: start.startLine,
          endLine: i,
        });
        open.delete(id);
      }
    }
  }

  return sections;
}

// ── Section comparison ──────────────────────────────────────────────────────

/**
 * @typedef {Object} SectionComparison
 * @property {string[]} matched - section IDs where content is identical
 * @property {string[]} diverged - section IDs where content differs
 * @property {string[]} upstreamOnly - sections in upstream but not local
 * @property {string[]} localOnly - sections in local but not upstream
 */

/**
 * Compare sections between upstream and local file content.
 * @param {string} upstreamContent
 * @param {string} localContent
 * @returns {SectionComparison}
 */
export function compareSections(upstreamContent, localContent) {
  const upstream = parseSections(upstreamContent);
  const local = parseSections(localContent);

  const matched = [];
  const diverged = [];
  const upstreamOnly = [];
  const localOnly = [];

  for (const [id, upSection] of upstream) {
    const localSection = local.get(id);
    if (!localSection) {
      upstreamOnly.push(id);
    } else if (upSection.content === localSection.content) {
      matched.push(id);
    } else {
      diverged.push(id);
    }
  }

  for (const id of local.keys()) {
    if (!upstream.has(id)) {
      localOnly.push(id);
    }
  }

  return { matched, diverged, upstreamOnly, localOnly };
}

// ── Full file validation ────────────────────────────────────────────────────

/**
 * @typedef {Object} ValidationResult
 * @property {string | null} sentinelHash - hash from local file's sentinel
 * @property {boolean} hasSections - whether any section markers were found
 * @property {SectionComparison} sections - section-level comparison
 */

/**
 * Validate a customize file by comparing upstream and local content.
 * Combines sentinel hash extraction with section-level comparison.
 * @param {string} upstreamContent - content from template repo
 * @param {string} localContent - content from downstream repo
 * @param {string} filepath - file path (for comment style detection)
 * @returns {ValidationResult}
 */
export function validateFile(upstreamContent, localContent, filepath) {
  const sentinelHash = parseSentinelHash(localContent);
  const upstreamSections = parseSections(upstreamContent);
  const localSections = parseSections(localContent);
  const hasSections = upstreamSections.size > 0 || localSections.size > 0;
  const sections = compareSections(upstreamContent, localContent);

  return { sentinelHash, hasSections, sections };
}

// ── Project identity parsing ───────────────────────────────────────────────

/**
 * Parse client/project names from repo-identity.md content.
 * Returns an array of non-placeholder names, or null if none found.
 * Order: [Client, Repository, Project] (matches iteration order below).
 * @param {string} content - file content of .ai/rules/repo-identity.md
 * @returns {string[] | null}
 */
export function parseProjectIdentity(content) {
  const names = [];
  for (const pattern of [
    /\*\*Client:\*\*\s*(.+?)[\s]*$/m,
    /\*\*Repository:\*\*\s*(.+?)[\s]*$/m,
    /\*\*Project:\*\*\s*(.+?)[\s]*$/m,
  ]) {
    const m = content.match(pattern);
    const val = m?.[1]?.trim();
    if (val && !val.startsWith("{{")) names.push(val);
  }
  return names.length > 0 ? names : null;
}
