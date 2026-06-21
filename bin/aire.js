#!/usr/bin/env node

////////////////////////////////////////////////////////////////////////////////
// PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY
//
// Component: 3Pillar AIRE Build Methodology
// Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.
// License: Proprietary - 3Pillar Background IP
// Date: 2026-02-13
//
// This file contains 3Pillar Pre-Existing Materials. When used in client
// deliveries, this component is licensed pursuant to the Master Services
// Agreement between 3Pillar Global and the client.
//
// USE RESTRICTIONS:
// Unauthorized use, reproduction, or distribution is strictly prohibited.
////////////////////////////////////////////////////////////////////////////////

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import readline from "readline";
import { readDocument } from "../lib/doc-reader.js";
import { execSync, execFileSync } from "child_process";
import {
  parseManifest,
  parseAgentRegistry,
  expandGlob,
  addGeneratedMarker,
  setAgentStatus,
  ensureDir,
  IDE_FOLDER_MAP,
  generateIdeConfigs,
  syncAgentsToIde,
} from "../lib/aire-utils.js";
import { validateFile } from "../lib/aire-validate.js";
import { run as runAgentSync } from "../scripts/check-agent-sync.js";
import { run as runRegistryIntegrity } from "../scripts/check-registry-integrity.js";
import { run as runDownstreamOnboarding } from "../scripts/check-downstream-onboarding.js";
import { run as runManifestCompleteness } from "../scripts/check-manifest-completeness.js";
import {
  runSdlcInit,
  runSdlcUpdate,
  runSdlcStatus,
  runSdlcRead,
  runSdlcNextNumber,
  ensureAireGitattributesBlock,
} from "../lib/sdlc-commands.js";

// Parse command line arguments
const args = process.argv.slice(2);
const mainCommand = args[0];
const subArg = args[1];
const forceMode = args.includes("--force") || args.includes("-f");
const skipPrompts = args.includes("--skip-prompts");
const skipIde = args.includes("--skip-ide");
const skipSdlc = args.includes("--skip-sdlc");

// Current working directory (the user's project)
const root = process.cwd();

// AIRE Build template repo root (where this CLI lives)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const TEMPLATE_ROOT = path.resolve(__dirname, "..");

// Template manifest path (in the template repo)
const MANIFEST_PATH = path.join(TEMPLATE_ROOT, "TEMPLATE-MANIFEST.md");
const BUILD_CYCLE_TEMPLATE = path.join(
  TEMPLATE_ROOT,
  "build-cycles",
  "template",
);
const SDLC_TEMPLATES_ROOT = path.join(TEMPLATE_ROOT, "aire-sdlc-agentic-templates");

// IDE_FOLDER_MAP is now imported from lib/aire-utils.js

/* ═══════════════════════ Helper Functions ═══════════════════════ */

function createPrompt() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

function askQuestion(rl, question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim());
    });
  });
}

// ensureDir is now imported from lib/aire-utils.js

function isGitRepo(dir) {
  try {
    execSync("git rev-parse --is-inside-work-tree", {
      cwd: dir,
      stdio: "pipe",
    });
    return true;
  } catch {
    return false;
  }
}

/**
 * Copy a single file from template repo to target project
 */
function copyTemplateFile(relPath, srcRoot, destRoot) {
  const srcPath = path.join(srcRoot, relPath);
  const destPath = path.join(destRoot, relPath);

  if (!fs.existsSync(srcPath)) {
    return false;
  }

  ensureDir(path.dirname(destPath));
  fs.copyFileSync(srcPath, destPath);
  return true;
}

/**
 * Copy a directory recursively
 */
function copyDirRecursive(srcDir, destDir) {
  ensureDir(destDir);
  let count = 0;
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);

    if (entry.isDirectory()) {
      count += copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      count++;
    }
  }
  return count;
}

/**
 * Compare two files and return whether they are identical
 */
function filesMatch(fileA, fileB) {
  if (!fs.existsSync(fileA) || !fs.existsSync(fileB)) return false;
  const a = fs.readFileSync(fileA);
  const b = fs.readFileSync(fileB);
  return a.equals(b);
}

/**
 * Simple unified diff between two text files (for display)
 */
function simpleDiff(templatePath, localPath, relPath) {
  const templateContent = fs.existsSync(templatePath)
    ? fs.readFileSync(templatePath, "utf-8")
    : "";
  const localContent = fs.existsSync(localPath)
    ? fs.readFileSync(localPath, "utf-8")
    : "";

  if (templateContent === localContent) return null;

  const templateLines = templateContent.split("\n");
  const localLines = localContent.split("\n");

  const output = [];
  output.push(`\x1b[1;33m--- template: ${relPath}\x1b[0m`);
  output.push(`\x1b[1;33m+++ local:    ${relPath}\x1b[0m`);

  const maxLen = Math.max(templateLines.length, localLines.length);
  let diffCount = 0;
  const MAX_DIFF_LINES = 40;

  for (let i = 0; i < maxLen; i++) {
    const tLine = i < templateLines.length ? templateLines[i] : undefined;
    const lLine = i < localLines.length ? localLines[i] : undefined;

    if (tLine !== lLine) {
      if (diffCount >= MAX_DIFF_LINES) {
        output.push(`\x1b[2m   ... (${maxLen - i} more lines differ)\x1b[0m`);
        break;
      }
      if (tLine !== undefined && lLine !== undefined) {
        output.push(`\x1b[31m- L${i + 1}: ${tLine}\x1b[0m`);
        output.push(`\x1b[32m+ L${i + 1}: ${lLine}\x1b[0m`);
        diffCount += 2;
      } else if (tLine !== undefined) {
        output.push(`\x1b[31m- L${i + 1}: ${tLine}\x1b[0m`);
        diffCount++;
      } else {
        output.push(`\x1b[32m+ L${i + 1}: ${lLine}\x1b[0m`);
        diffCount++;
      }
    }
  }

  return output.join("\n");
}

// generateIdeConfigs is now imported from lib/aire-utils.js

// syncAgentsToIde is now imported from lib/aire-utils.js

/* ═══════════════════════ Jira MCP Helpers ═══════════════════════ */

function configureAtlassianMCP(rootDir) {
  const vscodeDir = path.join(rootDir, ".vscode");
  ensureDir(vscodeDir);
  const mcpConfigPath = path.join(vscodeDir, "mcp.json");

  const atlassianConfig = {
    servers: {
      "atlassian-rovo": {
        command: "npx",
        args: ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"],
      },
    },
  };

  let finalConfig = atlassianConfig;
  if (fs.existsSync(mcpConfigPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(mcpConfigPath, "utf-8"));
      if (existing.servers) {
        finalConfig.servers = {
          ...existing.servers,
          ...atlassianConfig.servers,
        };
      }
      finalConfig = { ...existing, ...finalConfig };
    } catch (e) {
      try { fs.copyFileSync(mcpConfigPath, mcpConfigPath + ".bak"); } catch {}
      console.log("   ⚠️  Could not parse existing mcp.json — backed up to mcp.json.bak and rewriting.");
    }
  }

  fs.writeFileSync(mcpConfigPath, JSON.stringify(finalConfig, null, 2));
  console.log("   ✅ Atlassian MCP configured in .vscode/mcp.json");
  console.log("      - Server: atlassian-rovo (mcp-remote)");
  console.log("      - Auth: OAuth 2.1 (Browser-based)");
  console.log("\n   👉 NEXT STEPS:");
  console.log("      1. Reload your IDE window.");
  console.log("      2. Open Copilot Chat.");
  console.log("      3. Follow the browser prompt to log in to Atlassian.");
}

function configureCursorAtlassianMCP(rootDir) {
  const cursorDir = path.join(rootDir, ".cursor");
  ensureDir(cursorDir);
  const mcpConfigPath = path.join(cursorDir, "mcp.json");

  const atlassianConfig = {
    mcpServers: {
      "atlassian-rovo": {
        command: "npx",
        args: ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"],
      },
    },
  };

  let finalConfig = atlassianConfig;
  if (fs.existsSync(mcpConfigPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(mcpConfigPath, "utf-8"));
      if (existing.mcpServers) {
        finalConfig.mcpServers = {
          ...existing.mcpServers,
          ...atlassianConfig.mcpServers,
        };
      }
      finalConfig = { ...existing, ...finalConfig };
    } catch (e) {
      try { fs.copyFileSync(mcpConfigPath, mcpConfigPath + ".bak"); } catch {}
      console.log("   ⚠️  Could not parse existing mcp.json — backed up to mcp.json.bak and rewriting.");
    }
  }

  fs.writeFileSync(mcpConfigPath, JSON.stringify(finalConfig, null, 2));
  console.log("   ✅ Atlassian MCP configured in .cursor/mcp.json");
  console.log("      - Server: atlassian-rovo (mcp-remote)");
  console.log("      - Auth: OAuth 2.1 (Browser-based)");
  console.log("\n   👉 NEXT STEPS:");
  console.log(
    "      1. Reload your IDE window (Cmd/Ctrl + Shift + P > Reload Window).",
  );
  console.log("      2. Open Cursor Chat (Cmd/Ctrl + L).");
  console.log("      3. Follow the browser prompt to log in to Atlassian.");
  console.log(
    "      4. Verify connection in Settings > Tools & Integrations > MCP Tools.",
  );
}

function configureClaudeAtlassianMCP(rootDir) {
  const mcpConfigPath = path.join(rootDir, ".mcp.json");

  const atlassianConfig = {
    mcpServers: {
      "atlassian-rovo": {
        command: "npx",
        args: ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"],
      },
    },
  };

  let finalConfig = atlassianConfig;
  if (fs.existsSync(mcpConfigPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(mcpConfigPath, "utf-8"));
      if (existing.mcpServers) {
        finalConfig.mcpServers = {
          ...existing.mcpServers,
          ...atlassianConfig.mcpServers,
        };
      }
      finalConfig = { ...existing, ...finalConfig };
    } catch (e) {
      try { fs.copyFileSync(mcpConfigPath, mcpConfigPath + ".bak"); } catch {}
      console.log("   ⚠️  Could not parse existing .mcp.json — backed up to .mcp.json.bak and rewriting.");
    }
  }

  fs.writeFileSync(mcpConfigPath, JSON.stringify(finalConfig, null, 2));
  console.log("   ✅ Atlassian MCP configured in .mcp.json (project-scoped)");
  console.log("      - Server: atlassian-rovo (mcp-remote)");
  console.log("      - Auth: OAuth 2.1 (Browser-based)");
  console.log("      - Scope: Project (shared with team via version control)");
  console.log("\n   👉 NEXT STEPS:");
  console.log("      1. Approve the server when prompted by Claude Code.");
  console.log("      2. Follow the browser prompt to log in to Atlassian.");
  console.log("      3. Verify with: claude mcp list");
  console.log(
    "\n   💡 TIP: Use 'claude mcp reset-project-choices' to reset approvals.",
  );
}

function configureWindsurfAtlassianMCP(rootDir) {
  const windsurfDir = path.join(rootDir, ".windsurf");
  ensureDir(windsurfDir);
  const mcpConfigPath = path.join(windsurfDir, "mcp_config.json");

  const atlassianConfig = {
    mcpServers: {
      "atlassian-rovo": {
        command: "npx",
        args: ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"],
      },
    },
  };

  let finalConfig = atlassianConfig;
  if (fs.existsSync(mcpConfigPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(mcpConfigPath, "utf-8"));
      if (existing.mcpServers) {
        finalConfig.mcpServers = {
          ...existing.mcpServers,
          ...atlassianConfig.mcpServers,
        };
      }
      finalConfig = { ...existing, ...finalConfig };
    } catch (e) {
      try { fs.copyFileSync(mcpConfigPath, mcpConfigPath + ".bak"); } catch {}
      console.log(
        "   ⚠️  Could not parse existing mcp_config.json — backed up to mcp_config.json.bak and rewriting.",
      );
    }
  }

  fs.writeFileSync(mcpConfigPath, JSON.stringify(finalConfig, null, 2));
  console.log("   ✅ Atlassian MCP configured in .windsurf/mcp_config.json");
  console.log("      - Server: atlassian-rovo (mcp-remote)");
  console.log("      - Auth: OAuth 2.1 (Browser-based)");
  console.log("\n   👉 NEXT STEPS:");
  console.log("      1. Reload Windsurf IDE.");
  console.log("      2. Open Cascade panel.");
  console.log(
    "      3. Click MCPs icon (top right) to view installed servers.",
  );
  console.log("      4. Follow browser prompt to authenticate with Atlassian.");
}

function configureAntigravityAtlassianMCP(rootDir) {
  const geminiDir = path.join(rootDir, ".gemini");
  const antigravityDir = path.join(geminiDir, "antigravity");
  ensureDir(antigravityDir);
  const mcpConfigPath = path.join(antigravityDir, "mcp_config.json");

  const atlassianConfig = {
    mcpServers: {
      "atlassian-mcp-server": {
        command: "npx",
        args: ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/sse"],
        env: {},
      },
    },
  };

  let finalConfig = atlassianConfig;
  if (fs.existsSync(mcpConfigPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(mcpConfigPath, "utf-8"));
      if (existing.mcpServers) {
        finalConfig.mcpServers = {
          ...existing.mcpServers,
          ...atlassianConfig.mcpServers,
        };
      }
      finalConfig = { ...existing, ...finalConfig };
    } catch (e) {
      try { fs.copyFileSync(mcpConfigPath, mcpConfigPath + ".bak"); } catch {}
      console.log(
        "   ⚠️  Could not parse existing mcp_config.json — backed up to mcp_config.json.bak and rewriting.",
      );
    }
  }

  fs.writeFileSync(mcpConfigPath, JSON.stringify(finalConfig, null, 2));
  console.log(
    "   ✅ Atlassian MCP configured in .gemini/antigravity/mcp_config.json",
  );
  console.log("      - Server: atlassian-mcp-server (SSE transport)");
  console.log("      - Auth: OAuth 2.1 (Browser-based)");
  console.log("\n   👉 NEXT STEPS:");
  console.log("      1. Reload your IDE window.");
  console.log("      2. Follow the browser prompt to log in to Atlassian.");
  console.log("      3. Verify connection in Antigravity MCP settings.");
}

function configureKiroAtlassianMCP(rootDir) {
  const kiroDir = path.join(rootDir, ".kiro");
  const settingsDir = path.join(kiroDir, "settings");
  ensureDir(settingsDir);
  const mcpConfigPath = path.join(settingsDir, "mcp.json");

  const atlassianConfig = {
    mcpServers: {
      "atlassian-rovo": {
        command: "npx",
        args: ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"],
        disabled: false,
        autoApprove: [],
      },
    },
  };

  let finalConfig = atlassianConfig;
  if (fs.existsSync(mcpConfigPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(mcpConfigPath, "utf-8"));
      if (existing.mcpServers) {
        finalConfig.mcpServers = {
          ...existing.mcpServers,
          ...atlassianConfig.mcpServers,
        };
      }
      finalConfig = { ...existing, ...finalConfig };
    } catch (e) {
      try { fs.copyFileSync(mcpConfigPath, mcpConfigPath + ".bak"); } catch {}
      console.log("   ⚠️  Could not parse existing mcp.json — backed up to mcp.json.bak and rewriting.");
    }
  }

  fs.writeFileSync(mcpConfigPath, JSON.stringify(finalConfig, null, 2));
  console.log("   ✅ Atlassian MCP configured in .kiro/settings/mcp.json");
  console.log("      - Server: atlassian-rovo (mcp-remote)");
  console.log("      - Auth: OAuth 2.1 (Browser-based)");
  console.log("\n   👉 NEXT STEPS:");
  console.log("      1. Reload Kiro IDE window.");
  console.log("      2. The MCP server will reconnect automatically.");
  console.log("      3. Follow the browser prompt to log in to Atlassian.");
  console.log(
    "      4. Verify connection in MCP Server view in Kiro feature panel.",
  );
}

function configureCodexAtlassianMCP(rootDir) {
  const codexDir = path.join(rootDir, ".codex");
  ensureDir(codexDir);
  const mcpConfigPath = path.join(codexDir, "mcp.json");

  const atlassianConfig = {
    mcpServers: {
      "atlassian-rovo": {
        command: "npx",
        args: ["-y", "mcp-remote", "https://mcp.atlassian.com/v1/mcp"],
      },
    },
  };

  let finalConfig = atlassianConfig;
  if (fs.existsSync(mcpConfigPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(mcpConfigPath, "utf-8"));
      if (existing.mcpServers) {
        finalConfig.mcpServers = {
          ...existing.mcpServers,
          ...atlassianConfig.mcpServers,
        };
      }
      finalConfig = { ...existing, ...finalConfig };
    } catch (e) {
      try { fs.copyFileSync(mcpConfigPath, mcpConfigPath + ".bak"); } catch {}
      console.log("   ⚠️  Could not parse existing mcp.json — backed up to mcp.json.bak and rewriting.");
    }
  }

  fs.writeFileSync(mcpConfigPath, JSON.stringify(finalConfig, null, 2));
  console.log("   ✅ Atlassian MCP configured in .codex/mcp.json");
  console.log("      - Server: atlassian-rovo (mcp-remote)");
  console.log("      - Auth: OAuth 2.1 (Browser-based)");
  console.log("\n   👉 NEXT STEPS:");
  console.log("      1. Reload your IDE window.");
  console.log("      2. Follow the browser prompt to log in to Atlassian.");
  console.log("      3. Verify connection in Codex MCP settings.");
}

function detectProjectMode(projectRoot) {
  return fs.existsSync(path.join(projectRoot, "SPEC")) ? "sdlc" : "build";
}

/* ═══════════════════════ aire init ═══════════════════════ */

if (mainCommand === "init") {
  console.log("");
  console.log(
    "╔══════════════════════════════════════════════════════════════════════════════╗",
  );
  console.log(
    "║                                                                              ║",
  );
  console.log(
    "║                          AIRE Build — Project Setup                          ║",
  );
  console.log(
    "║                             by 3Pillar Global                                ║",
  );
  console.log(
    "║                                                                              ║",
  );
  console.log(
    "║  Copyright © 2026 3Pillar Global, Inc. All Rights Reserved.                  ║",
  );
  console.log(
    "║  PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY               ║",
  );
  console.log(
    "║  License: Proprietary - 3Pillar Background IP  |  v0.1.0                     ║",
  );
  console.log(
    "║                                                                              ║",
  );
  console.log(
    "║  This file contains 3Pillar Pre-Existing Materials. When used in client      ║",
  );
  console.log(
    "║  deliveries, this component is licensed pursuant to the Master Services      ║",
  );
  console.log(
    "║  Agreement between 3Pillar Global and the client.                            ║",
  );
  console.log(
    "║  USE RESTRICTIONS: Unauthorized use, reproduction, or distribution           ║",
  );
  console.log(
    "║  is strictly prohibited.                                                     ║",
  );
  console.log(
    "║                                                                              ║",
  );
  console.log(
    "╚══════════════════════════════════════════════════════════════════════════════╝",
  );
  console.log("");

  // Mode selection — AIRE Build vs AIRE SDLC Agentic Framework
  {
    const modeRl = createPrompt();
    console.log("   Which AIRE framework do you want to initialize?\n");
    console.log("   1. AIRE Build");
    console.log("   2. AIRE SDLC Agentic Framework");
    console.log("");
    const modeChoice = await askQuestion(
      modeRl,
      "   Enter choice (1-2) [default: 1]: ",
    );
    modeRl.close();
    console.log("");

    if (modeChoice === "2") {
      const helpers = {
        createPrompt,
        askQuestion,
        ensureDir,
        copyTemplateFile: (relPath, srcRoot, destRoot) =>
          copyTemplateFile(relPath, srcRoot, destRoot),
        configureAtlassianMCP,
        configureCursorAtlassianMCP,
        configureClaudeAtlassianMCP,
        configureWindsurfAtlassianMCP,
        configureAntigravityAtlassianMCP,
        configureKiroAtlassianMCP,
        configureCodexAtlassianMCP,
      };
      await runSdlcInit(root, SDLC_TEMPLATES_ROOT, forceMode, helpers);
      process.exit(0);
    }
  }

  // Verify manifest exists in the template repo
  if (!fs.existsSync(MANIFEST_PATH)) {
    console.log("❌ TEMPLATE-MANIFEST.md not found in the AIRE Build repo.");
    console.log(`   Expected at: ${MANIFEST_PATH}`);
    process.exit(1);
  }

  // Check if we're initializing into the template repo itself
  const resolvedRoot = path.resolve(root);
  const resolvedTemplate = path.resolve(TEMPLATE_ROOT);
  if (resolvedRoot === resolvedTemplate) {
    console.log("⚠️  You are inside the AIRE Build template repo itself.");
    console.log(
      "   Run 'aire init' from your PROJECT directory, not the template.",
    );
    process.exit(1);
  }

  // Parse the manifest (expand globs against template root)
  const categories = parseManifest(MANIFEST_PATH, TEMPLATE_ROOT);
  const mustSync = categories["must-sync"] || [];
  const customize = categories["customize"] || [];
  const scaffoldOnly = categories["scaffold-only"] || [];
  const allFiles = [...mustSync, ...customize, ...scaffoldOnly];

  // Check for existing files
  const existingFiles = allFiles.filter((f) =>
    fs.existsSync(path.join(root, f)),
  );

  if (existingFiles.length > 0 && !forceMode) {
    console.log(
      `⚠️  Found ${existingFiles.length} existing AIRE Build files in this project.`,
    );
    console.log("   These will be overwritten with template versions.");
    console.log("   Use 'aire init --force' to skip this check.\n");

    const rl = createPrompt();
    const proceed = await askQuestion(rl, "   Continue? (y/n) [default: y]: ");
    rl.close();

    if (proceed.toLowerCase() === "n" || proceed.toLowerCase() === "no") {
      console.log("❌ Cancelled.");
      process.exit(0);
    }
    console.log("");
  }

  // Step 1: Ensure git repo
  console.log("🔧 Step 1: Git Repository\n");
  if (!isGitRepo(root)) {
    const rl = createPrompt();
    const shouldInit = await askQuestion(
      rl,
      "   Not a git repo. Initialize one? (y/n) [default: y]: ",
    );
    rl.close();

    if (
      shouldInit === "" ||
      shouldInit.toLowerCase() === "y" ||
      shouldInit.toLowerCase() === "yes"
    ) {
      execSync("git init", { cwd: root, stdio: "inherit" });
      console.log("   ✅ Git repository initialized.\n");
    } else {
      console.log("   ⚠️  Continuing without git.\n");
    }
  } else {
    console.log("   ✅ Git repository detected.\n");
  }

  // Step 2: IDE Selection (asked early so we can filter files)
  const ALL_IDE_PREFIXES = [
    ".claude/",
    ".cursor/",
    ".windsurf/",
    ".agent/",
    ".kiro/",
    ".codex/",
  ];

  const ideNames = {
    ".claude": "Claude Code",
    ".cursor": "Cursor",
    ".windsurf": "Windsurf",
    ".github": "GitHub Copilot",
    ".agent": "Antigravity",
    ".kiro": "Kiro",
    ".codex": "Codex",
  };

  let selectedIde = "skip";

  if (!skipIde) {
    console.log("🔧 Step 2: IDE Selection\n");

    const rl = createPrompt();

    console.log("   Which IDE are you using?\n");
    console.log("   1. Claude Code");
    console.log("   2. Cursor");
    console.log("   3. Windsurf");
    console.log("   4. GitHub Copilot");
    console.log("   5. Antigravity");
    console.log("   6. Kiro");
    console.log("   7. Codex");
    console.log("   8. All IDEs");
    console.log("   9. Skip");
    console.log("");

    const ideChoice = await askQuestion(
      rl,
      "   Enter choice (1-9) [default: 1]: ",
    );
    rl.close();

    const ideMap = {
      1: ".claude",
      2: ".cursor",
      3: ".windsurf",
      4: ".github",
      5: ".agent",
      6: ".kiro",
      7: ".codex",
      8: "all",
      9: "skip",
    };

    selectedIde = ideMap[ideChoice || "1"] || ".claude";

    if (selectedIde === "skip") {
      console.log("   ⏭️  Skipped. No IDE files will be installed.\n");
    } else if (selectedIde === "all") {
      console.log("   ✅ All IDEs selected.\n");
    } else {
      console.log(`   ✅ ${ideNames[selectedIde]} selected.\n`);
    }
  } else {
    console.log("🔧 Step 2: IDE Selection\n");
    console.log(
      "   ⏭️  Skipped (--skip-ide). No IDE files will be installed.\n",
    );
  }

  // Helper: check if a file should be skipped based on IDE selection
  // Skips .ai/ files (content goes into IDE folder in Step 4)
  // Skips non-selected IDE folder files
  function shouldSkipForIde(relPath) {
    // Always skip .ai/ — content is copied into IDE folder in Step 4
    if (relPath.startsWith(".ai/")) return true;

    for (const prefix of ALL_IDE_PREFIXES) {
      if (relPath.startsWith(prefix)) {
        if (selectedIde === "all") return false;
        if (selectedIde === "skip") return true;
        return !relPath.startsWith(selectedIde + "/");
      }
    }
    return false;
  }

  // Step 3: Copy template files from the repo (filtered by IDE selection)
  console.log("🔧 Step 3: Installing Template Files\n");

  let copiedCount = 0;
  let skippedCount = 0;
  let ideSkippedCount = 0;

  // Copy must-sync files
  console.log("   [must-sync] Core methodology files:");
  for (const relPath of mustSync) {
    if (shouldSkipForIde(relPath)) {
      ideSkippedCount++;
      continue;
    }
    if (copyTemplateFile(relPath, TEMPLATE_ROOT, root)) {
      copiedCount++;
    } else {
      skippedCount++;
    }
  }
  console.log(
    `   ✅ ${mustSync.length - ideSkippedCount} must-sync files processed` +
      (ideSkippedCount > 0
        ? ` (${ideSkippedCount} other-IDE files skipped).\n`
        : ".\n"),
  );

  // Reset IDE skip count per category
  let ideSkippedCustomize = 0;

  // Copy customize files
  console.log("   [customize] Customizable files:");
  for (const relPath of customize) {
    if (shouldSkipForIde(relPath)) {
      ideSkippedCustomize++;
      continue;
    }
    if (copyTemplateFile(relPath, TEMPLATE_ROOT, root)) {
      copiedCount++;
    } else {
      skippedCount++;
    }
  }
  console.log(
    `   ✅ ${customize.length - ideSkippedCustomize} customize files processed` +
      (ideSkippedCustomize > 0
        ? ` (${ideSkippedCustomize} other-IDE files skipped).\n`
        : ".\n"),
  );

  // Copy scaffold-only files (no IDE files expected here, but filter anyway)
  console.log("   [scaffold-only] Seed structure:");
  for (const relPath of scaffoldOnly) {
    if (shouldSkipForIde(relPath)) continue;
    if (copyTemplateFile(relPath, TEMPLATE_ROOT, root)) {
      copiedCount++;
    } else {
      skippedCount++;
    }
  }
  console.log(`   ✅ ${scaffoldOnly.length} scaffold-only files processed.\n`);

  // Create docs/ subdirectories and context-solution/ (git doesn't track empty folders)
  const docsSubdirs = [
    "docs/architecture/current",
    "docs/architecture/design",
    "docs/plans",
    "docs/reviews",
    "docs/testing",
    "docs/enhancements",
    "docs/enhancements/screenshots",
    "context-solution",
  ];
  for (const sub of docsSubdirs) {
    ensureDir(path.join(root, sub));
  }
  console.log("   [scaffold] Directory structure created:");
  console.log("   ✅ docs/architecture/current/, docs/architecture/design/,");
  console.log("      docs/plans/, docs/reviews/, docs/testing/,");
  console.log("      docs/enhancements/, docs/enhancements/screenshots/");
  console.log("   ✅ context-solution/\n");

  console.log(
    `   📦 Total: ${copiedCount} files installed, ${skippedCount} skipped (not in template).\n`,
  );

  // Step 3b: Generate agent registry (context-project/agents.md)
  {
    const agentTemplateSrc = path.join(
      TEMPLATE_ROOT,
      "context-project",
      "agents.TEMPLATE.md",
    );
    const agentRegistryDest = path.join(root, "context-project", "agents.md");
    if (fs.existsSync(agentTemplateSrc)) {
      ensureDir(path.dirname(agentRegistryDest));
      fs.copyFileSync(agentTemplateSrc, agentRegistryDest);

      if (skipSdlc) {
        // Disable all AI-Native SDLC agents in the registry
        let regContent = fs.readFileSync(agentRegistryDest, "utf-8");
        const { upstream } = parseAgentRegistry(regContent);
        const sdlcAgents = upstream.filter((a) =>
          a.source.includes("AI-Native-SDLC/"),
        );
        for (const agent of sdlcAgents) {
          const result = setAgentStatus(regContent, agent.agent, "disabled");
          regContent = result.content;
        }
        fs.writeFileSync(agentRegistryDest, regContent);
      }

      console.log("   ✅ Agent registry created: context-project/agents.md");
      if (skipSdlc) {
        console.log("      (AI-Native SDLC agents disabled)");
      }
      console.log("");
    }
  }

  // Step 4: IDE Configuration
  // - Copy .ai/ (agents + rules) into the selected IDE folder(s)
  // - Copy AI-Native-SDLC/  to project root
  // - Create IDE-specific system prompt file
  if (selectedIde !== "skip") {
    console.log("🔧 Step 4: IDE Configuration\n");

    const aiSrcDir = path.join(TEMPLATE_ROOT, ".ai");
    const sdlcSrcDir = path.join(TEMPLATE_ROOT, "AI-Native-SDLC");

    const ideFolders =
      selectedIde === "all"
        ? [".claude", ".cursor", ".windsurf", ".github", ".agent", ".kiro", ".codex"]
        : [selectedIde];

    // Always-on agents are handled by syncAgentsToIde() below

    // Copy .ai/rules/ into each IDE folder
    for (const ideFolder of ideFolders) {
      const ideDestDir = path.join(root, ideFolder);
      let fileCount = 0;

      // Copy .ai/rules/ → <ide>/rules/
      const rulesSrc = path.join(aiSrcDir, "rules");
      if (fs.existsSync(rulesSrc)) {
        fileCount += copyDirRecursive(rulesSrc, path.join(ideDestDir, "rules"));
      }

      console.log(
        `   ✅ ${ideNames[ideFolder] || ideFolder} — ${fileCount} rules files → ${ideFolder}/`,
      );
    }

    // Sync registry-controlled agents to .agents/ + IDE folders
    const agentSyncResult = syncAgentsToIde(root, TEMPLATE_ROOT);
    console.log(
      `   ✅ Agent sync — ${agentSyncResult.copied} file(s) to IDE folders`,
    );

    // Copy AI-Native-SDLC/ to project root (brownfield workflows, agents, rulebooks)
    if (!skipSdlc && fs.existsSync(sdlcSrcDir)) {
      const sdlcDestDir = path.join(root, "AI-Native-SDLC");
      const sdlcCount = copyDirRecursive(sdlcSrcDir, sdlcDestDir);
      console.log(`   ✅ AI-Native-SDLC — ${sdlcCount} files`);
    } else if (skipSdlc) {
      console.log(
        "   ⏭️  AI-Native SDLC skipped (--skip-sdlc). AIRE Build methodology installed without agent framework.",
      );
    }

    // For Codex: write .codex/AGENTS.md with AIRE Build workflow instructions
    if (selectedIde === ".codex" || selectedIde === "all") {
      const claudeMdSrc = path.join(TEMPLATE_ROOT, ".claude", "CLAUDE.md");
      const codexAgentsMdDest = path.join(root, ".codex", "AGENTS.md");
      if (fs.existsSync(claudeMdSrc)) {
        ensureDir(path.join(root, ".codex"));
        fs.copyFileSync(claudeMdSrc, codexAgentsMdDest);
        console.log("   ✅ .codex/AGENTS.md created with AIRE Build workflow instructions");
      }
    }

    // Generate IDE config files (security, change review, SDLC if active)
    const ideGenResult = generateIdeConfigs(root, TEMPLATE_ROOT);
    console.log(
      `   ✅ IDE config files generated (${ideGenResult.filesWritten} files${ideGenResult.sdlcIncluded ? ", AI-Native SDLC included" : ""})`,
    );

    // Ensure context-project subdirectories exist for brownfield output
    ensureDir(path.join(root, "context-project", "architecture", "current"));
    ensureDir(path.join(root, "context-project", "architecture-diagrams"));

    // Configure git hooks
    const hooksDir = path.join(root, ".githooks");
    if (fs.existsSync(hooksDir) && isGitRepo(root)) {
      try {
        execSync("git config core.hooksPath .githooks", {
          cwd: root,
          stdio: "pipe",
        });
        console.log("   ✅ Git hooks path set to .githooks/");
      } catch {
        console.log("   ⚠️  Could not configure git hooks path.");
      }
    }

    console.log("");
  } else {
    console.log("🔧 Step 4: IDE Configuration\n");
    console.log("   ⏭️  Skipped.\n");
  }

  // Step 5: Customization prompts
  // Runs after IDE copy so placeholders are replaced in the IDE folder
  if (!skipPrompts) {
    console.log("🔧 Step 5: Project Customization\n");

    const rl = createPrompt();

    const repoName = await askQuestion(
      rl,
      `   Repository name [default: ${path.basename(root)}]: `,
    );
    const clientName = await askQuestion(
      rl,
      "   Client name (e.g., Acme Corp): ",
    );
    const projectDesc = await askQuestion(rl, "   Project description: ");

    rl.close();

    const finalRepoName = repoName || path.basename(root);

    // Files to update with placeholders
    const filesToUpdate = ["CLAUDE.md", "AGENTS.md"];

    // Add repo-identity.md in each selected IDE folder
    const ideFoldersForCustom =
      selectedIde === "all"
        ? [".claude", ".cursor", ".windsurf", ".github", ".agent", ".kiro", ".codex"]
        : selectedIde !== "skip"
          ? [selectedIde]
          : [];

    for (const ideFolder of ideFoldersForCustom) {
      filesToUpdate.push(`${ideFolder}/rules/repo-identity.md`);
    }

    for (const relPath of filesToUpdate) {
      const fullPath = path.join(root, relPath);
      if (fs.existsSync(fullPath)) {
        let content = fs.readFileSync(fullPath, "utf-8");
        content = content.replace(/\{\{REPO_NAME\}\}/g, finalRepoName);
        content = content.replace(/\{\{CLIENT_NAME\}\}/g, clientName);
        content = content.replace(/\{\{PROJECT_DESCRIPTION\}\}/g, projectDesc);
        fs.writeFileSync(fullPath, content);
        console.log(`   ✅ Updated ${relPath}`);
      }
    }

    console.log("");
  } else {
    console.log("🔧 Step 5: Project Customization\n");
    console.log("   ⏭️  Skipped (--skip-prompts).\n");
  }

  // Step 6: Jira Integration
  if (selectedIde !== "skip") {
    console.log("🔧 Step 6: Jira Integration (Official Atlassian MCP)\n");

    const jiraRl = createPrompt();
    const enableJira = await askQuestion(
      jiraRl,
      "   Enable Jira integration? (y/n) [default: y]: ",
    );
    jiraRl.close();

    if (
      enableJira === "" ||
      enableJira.toLowerCase() === "y" ||
      enableJira.toLowerCase() === "yes"
    ) {
      console.log("");

      const ideFoldersForJira =
        selectedIde === "all"
          ? [".claude", ".cursor", ".windsurf", ".github", ".agent", ".kiro", ".codex"]
          : [selectedIde];

      for (const ideFolder of ideFoldersForJira) {
        if (ideFolder !== ideFoldersForJira[0]) console.log("");

        if (ideFolder === ".github") {
          configureAtlassianMCP(root);
        } else if (ideFolder === ".cursor") {
          configureCursorAtlassianMCP(root);
        } else if (ideFolder === ".claude") {
          configureClaudeAtlassianMCP(root);
        } else if (ideFolder === ".windsurf") {
          configureWindsurfAtlassianMCP(root);
        } else if (ideFolder === ".agent") {
          configureAntigravityAtlassianMCP(root);
        } else if (ideFolder === ".kiro") {
          configureKiroAtlassianMCP(root);
        } else if (ideFolder === ".codex") {
          configureCodexAtlassianMCP(root);
        }
      }

      console.log("");
    } else {
      console.log("   ⏭️  Skipping Jira integration.\n");
    }
  } else {
    console.log("🔧 Step 6: Jira Integration\n");
    console.log("   ⏭️  Skipped (no IDE selected).\n");
  }

  // Ensure merge=union is set for append-only artifacts (docs/status.md, etc.)
  console.log("🔧 Git Attributes\n");
  ensureAireGitattributesBlock(root);
  console.log("");

  // Done
  console.log("═".repeat(66));
  console.log("✅  INITIALIZATION COMPLETE");
  console.log("═".repeat(66));
  console.log("");
  console.log("📦 Installed from AIRE Build template:");
  console.log(`   • ${mustSync.length} must-sync files (core methodology)`);
  console.log(
    `   • ${customize.length} customize files (adapt for your project)`,
  );
  console.log(
    `   • ${scaffoldOnly.length} scaffold-only files (seed structure)`,
  );
  if (selectedIde !== "skip") {
    console.log(
      `   • Jira MCP configured for ${selectedIde === "all" ? "all IDEs" : ideNames[selectedIde]}`,
    );
  }
  console.log("");
  console.log("🚀 Next steps:");
  console.log(
    "   1. Review installed files, especially the 'customize' category",
  );
  console.log(
    "   2. git add -A && git commit -m 'chore: initialize AIRE Build template'",
  );
  console.log(
    "   3. To update: cd aire-build && git pull, then: aire sync sync",
  );
  console.log("   4. Use  aire cycle      to scaffold a new Build Cycle");
  console.log("");
  process.exit(0);
}

/* ═══════════════════════ aire sync ═══════════════════════ */

if (mainCommand === "sync") {
  console.log("");
  console.log(
    "╔══════════════════════════════════════════════════════════════════╗",
  );
  console.log(
    "║                  AIRE Build — Template Sync                      ║",
  );
  console.log(
    "╚══════════════════════════════════════════════════════════════════╝",
  );
  console.log("");

  // Verify the template repo (where the CLI is installed) has the manifest
  if (!fs.existsSync(MANIFEST_PATH)) {
    console.log("❌ TEMPLATE-MANIFEST.md not found in the AIRE Build repo.");
    console.log(`   Expected at: ${MANIFEST_PATH}`);
    console.log(
      "   Make sure your local aire-build repo is up to date (git pull).",
    );
    process.exit(1);
  }

  console.log(`   Template source: ${TEMPLATE_ROOT}`);
  console.log("   (Update with: cd <aire-build-repo> && git pull)\n");

  const categories = parseManifest(MANIFEST_PATH, TEMPLATE_ROOT);
  const validActions = ["sync", "diff", "status", "validate"];

  // Determine action — from arg or interactive
  let action = subArg;

  if (!action || !validActions.includes(action)) {
    console.log("   What would you like to do?\n");
    console.log(
      "   1. status  — See which files have diverged from the template",
    );
    console.log("   2. diff    — Review diffs for customizable files");
    console.log("   3. sync    — Pull all must-sync files from the template");
    console.log(
      "   4. validate — Check customize files for upstream improvements",
    );
    console.log("");

    const rl = createPrompt();
    const choice = await askQuestion(
      rl,
      "   Enter choice (1-4) [default: 1]: ",
    );
    rl.close();

    const actionMap = { 1: "status", 2: "diff", 3: "sync", 4: "validate" };
    action = actionMap[choice || "1"] || "status";
    console.log("");
  }

  // ─── STATUS ───
  if (action === "status") {
    console.log(
      "\x1b[36m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m",
    );
    console.log("\x1b[36m  AIRE Build — Template Sync Status\x1b[0m");
    console.log(
      "\x1b[36m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m",
    );
    console.log("");

    for (const [category, files] of Object.entries(categories)) {
      let matched = 0;
      let diverged = 0;
      let missingLocal = 0;
      let missingTemplate = 0;
      const divergedFiles = [];

      for (const relPath of files) {
        const templateFile = path.join(TEMPLATE_ROOT, relPath);
        const localFile = path.join(root, relPath);
        const inTemplate = fs.existsSync(templateFile);
        const inLocal = fs.existsSync(localFile);

        if (inTemplate && inLocal) {
          if (filesMatch(templateFile, localFile)) {
            matched++;
          } else {
            diverged++;
            divergedFiles.push(relPath);
          }
        } else if (inTemplate && !inLocal) {
          missingLocal++;
          divergedFiles.push(`${relPath} (missing locally)`);
        } else if (!inTemplate && inLocal) {
          missingTemplate++;
        }
      }

      const total = matched + diverged + missingLocal + missingTemplate;
      console.log(`\x1b[1;33m${category}\x1b[0m (${total} files)`);
      console.log(
        `  \x1b[32mmatched: ${matched}\x1b[0m  \x1b[31mdiverged: ${diverged}\x1b[0m  missing locally: ${missingLocal}  local only: ${missingTemplate}`,
      );

      for (const f of divergedFiles) {
        console.log(`    \x1b[31m-\x1b[0m ${f}`);
      }

      console.log("");
    }
  }

  // ─── DIFF ───
  if (action === "diff") {
    console.log(
      "\x1b[36m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m",
    );
    console.log("\x1b[36m  AIRE Build — Customize File Diffs\x1b[0m");
    console.log(
      "\x1b[36m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m",
    );
    console.log("");

    const customizeFiles = categories["customize"] || [];
    let hasDiffs = false;

    for (const relPath of customizeFiles) {
      const templateFile = path.join(TEMPLATE_ROOT, relPath);
      const localFile = path.join(root, relPath);

      if (
        fs.existsSync(templateFile) &&
        fs.existsSync(localFile) &&
        !filesMatch(templateFile, localFile)
      ) {
        const diff = simpleDiff(templateFile, localFile, relPath);
        if (diff) {
          console.log(diff);
          console.log("");
          hasDiffs = true;
        }
      }
    }

    if (!hasDiffs) {
      console.log("\x1b[32mAll customize files match the template.\x1b[0m");
    }
  }

  // ─── SYNC ───
  if (action === "sync") {
    console.log(
      "\x1b[36m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m",
    );
    console.log("\x1b[36m  AIRE Build — Sync Must-Sync Files\x1b[0m");
    console.log(
      "\x1b[36m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m",
    );
    console.log("");

    const mustSyncFiles = categories["must-sync"] || [];
    let synced = 0;
    let skipped = 0;

    for (const relPath of mustSyncFiles) {
      const templateFile = path.join(TEMPLATE_ROOT, relPath);

      if (fs.existsSync(templateFile)) {
        ensureDir(path.dirname(path.join(root, relPath)));
        fs.copyFileSync(templateFile, path.join(root, relPath));
        console.log(`  \x1b[32msynced\x1b[0m  ${relPath}`);
        synced++;
      } else {
        console.log(`  \x1b[33mskip\x1b[0m    ${relPath}  (not in template)`);
        skipped++;
      }
    }

    // Remove legacy .windsurf/.windsurfrules (superseded by .windsurf/rules/*.md)
    const legacyWindsurfRules = path.join(root, ".windsurf", ".windsurfrules");
    if (fs.existsSync(legacyWindsurfRules)) {
      fs.unlinkSync(legacyWindsurfRules);
      console.log(
        `  \x1b[32mremoved\x1b[0m  .windsurf/.windsurfrules  (superseded by .windsurf/rules/*.md)`,
      );
    }

    // Ensure docs/ subdirectory scaffold (enhancements/ + screenshots/)
    const syncDocsSubdirs = [
      "docs/architecture/current",
      "docs/architecture/design",
      "docs/plans",
      "docs/reviews",
      "docs/testing",
      "docs/enhancements",
      "docs/enhancements/screenshots",
    ];
    for (const sub of syncDocsSubdirs) {
      ensureDir(path.join(root, sub));
    }
    console.log(
      `  \x1b[32mensured\x1b[0m  docs/ subdirectories (enhancements/, enhancements/screenshots/, etc.)`,
    );

    // Ensure merge=union for append-only artifacts (docs/status.md, etc.)
    console.log("");
    console.log("\x1b[1;36m  Git Attributes\x1b[0m");
    ensureAireGitattributesBlock(root);

    // Sync agents from registry to IDE folders
    console.log("");
    console.log("\x1b[1;36m  Agent Sync\x1b[0m");
    const agentSyncResult = syncAgentsToIde(root, TEMPLATE_ROOT);

    // Print contract warnings
    if (agentSyncResult.warnings.length > 0) {
      console.log("");
      console.log("\x1b[1;33m  Contract Validation Warnings:\x1b[0m");
      for (const w of agentSyncResult.warnings) {
        console.log(w);
      }
    }

    console.log(
      `  📊 ${agentSyncResult.copied} file(s) copied, ${agentSyncResult.skipped} disabled (skipped), ${agentSyncResult.missing} source(s) not found`,
    );

    // Regenerate IDE config files
    console.log("");
    const ideGenResult = generateIdeConfigs(root, TEMPLATE_ROOT);
    console.log(
      `  \x1b[32msynced\x1b[0m  IDE config files (${ideGenResult.filesWritten} files regenerated)`,
    );

    console.log("");
    console.log(
      `\x1b[32mSynced: ${synced}\x1b[0m  \x1b[33mSkipped: ${skipped}\x1b[0m`,
    );
    console.log("");

    if (synced > 0) {
      console.log("Review changes with:");
      console.log("  git diff");
      console.log("Then commit the changes.");
    }
  }

  // ─── VALIDATE ───
  if (action === "validate") {
    console.log(
      "\x1b[36m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m",
    );
    console.log("\x1b[36m  AIRE Build — Validate Customize Files\x1b[0m");
    console.log(
      "\x1b[36m━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\x1b[0m",
    );
    console.log("");

    const customizeFiles = categories["customize"] || [];
    let filesChecked = 0;
    let filesWithChanges = 0;
    let totalDiverged = 0;

    for (const relPath of customizeFiles) {
      const templateFile = path.join(TEMPLATE_ROOT, relPath);
      const localFile = path.join(root, relPath);

      if (!fs.existsSync(localFile) || !fs.existsSync(templateFile)) continue;

      filesChecked++;
      const upstreamContent = fs.readFileSync(templateFile, "utf8");
      const localContent = fs.readFileSync(localFile, "utf8");
      const result = validateFile(upstreamContent, localContent, relPath);

      // Build sentinel info
      let sentinelInfo;
      if (result.sentinelHash) {
        // Try to get commit history from template repo
        let commits = [];
        try {
          const log = execFileSync(
            "git",
            ["log", "--oneline", `${result.sentinelHash}..HEAD`, "--", relPath],
            { cwd: TEMPLATE_ROOT, encoding: "utf8" },
          ).trim();
          commits = log ? log.split("\n").filter(Boolean) : [];
        } catch {
          // Sentinel hash may not exist in template repo history
        }

        if (commits.length > 0) {
          filesWithChanges++;
          sentinelInfo = `${result.sentinelHash.slice(0, 7)} (\x1b[1;33m${commits.length} upstream commit${commits.length === 1 ? "" : "s"} since\x1b[0m)`;
        } else {
          sentinelInfo = `${result.sentinelHash.slice(0, 7)} (\x1b[32mup to date\x1b[0m)`;
        }
      } else {
        sentinelInfo =
          "\x1b[1;33mno sentinel \u2014 add @aire-upstream-base marker to track alignment\x1b[0m";
      }

      // Build section info
      const { matched, diverged, upstreamOnly } = result.sections;
      const hasSectionIssues = diverged.length > 0 || upstreamOnly.length > 0;
      if (hasSectionIssues) totalDiverged += diverged.length;

      // Skip files with no sentinel, no sections, and no issues
      if (!result.sentinelHash && !result.hasSections && !hasSectionIssues) {
        continue;
      }

      // Print file report
      console.log(`\x1b[36m${relPath}\x1b[0m`);
      console.log(`  sentinel:  ${sentinelInfo}`);

      if (result.hasSections) {
        const syncSafeTotal = matched.length + diverged.length;
        const sectionSummary = [];
        if (syncSafeTotal > 0) {
          sectionSummary.push(
            `${syncSafeTotal} sync-safe (${diverged.length > 0 ? `\x1b[31m${diverged.length} diverged\x1b[0m` : `\x1b[32m0 diverged\x1b[0m`})`,
          );
        }
        console.log(`  sections:  ${sectionSummary.join(", ") || "none"}`);

        for (const id of diverged) {
          console.log(`    \x1b[31mdiverged\x1b[0m: ${id}`);
        }
        for (const id of upstreamOnly) {
          console.log(
            `    \x1b[1;33mnew upstream\x1b[0m: ${id} \u2014 not present locally`,
          );
        }
      } else if (result.sentinelHash) {
        console.log("  sections:  no section markers found");
      }

      console.log("");
    }

    console.log(
      `Summary: ${filesChecked} files checked, ${filesWithChanges} with upstream changes, ${totalDiverged} diverged section${totalDiverged === 1 ? "" : "s"}`,
    );
  }

  console.log("");
  process.exit(0);
}

/* ═══════════════════════ aire agents ═══════════════════════ */

if (mainCommand === "agents") {
  const agentsSubCommand = subArg; // list | sync | add | disable | enable | undefined
  const agentsArg = args[2]; // <path> or <name>

  const REGISTRY_PATH = path.join(root, "context-project", "agents.md");

  // Gate: registry must exist
  if (!fs.existsSync(REGISTRY_PATH)) {
    console.log("");
    console.log("❌ Agent registry not found: context-project/agents.md");
    console.log(
      "   Run \x1b[1maire init\x1b[0m to scaffold the project, or copy from the template:",
    );
    console.log(
      "   cp context-project/agents.TEMPLATE.md context-project/agents.md",
    );
    console.log("");
    process.exit(1);
  }

  const registryContent = fs.readFileSync(REGISTRY_PATH, "utf-8");
  const { upstream, local } = parseAgentRegistry(registryContent);

  /* ─── aire agents list ─── */

  if (agentsSubCommand === "list" || !agentsSubCommand) {
    console.log("");
    console.log(
      "╔══════════════════════════════════════════════════════════════════╗",
    );
    console.log(
      "║                AIRE Build — Agent Registry                       ║",
    );
    console.log(
      "╚══════════════════════════════════════════════════════════════════╝",
    );
    console.log("");

    // Print upstream agents
    console.log("\x1b[1;36m  Upstream Agents\x1b[0m");
    console.log("  " + "─".repeat(62));
    console.log(
      `  ${"Agent".padEnd(32)} ${"Status".padEnd(10)} ${"IDE Targets"}`,
    );
    console.log("  " + "─".repeat(62));

    for (const a of upstream) {
      const statusColor = a.status === "active" ? "\x1b[32m" : "\x1b[33m";
      console.log(
        `  ${a.agent.padEnd(32)} ${statusColor}${a.status.padEnd(10)}\x1b[0m ${a.ideTargets.join(", ")}`,
      );
    }

    console.log("");

    // Print local agents
    console.log("\x1b[1;36m  Local Agents\x1b[0m");
    console.log("  " + "─".repeat(62));
    console.log(
      `  ${"Agent".padEnd(32)} ${"Scope".padEnd(18)} ${"IDE Targets"}`,
    );
    console.log("  " + "─".repeat(62));

    if (local.length === 0) {
      console.log(
        "  \x1b[2m(none — add project-specific agents with: aire agents add <path>)\x1b[0m",
      );
    } else {
      for (const a of local) {
        console.log(
          `  ${a.agent.padEnd(32)} ${a.scope.padEnd(18)} ${a.ideTargets.join(", ")}`,
        );
      }
    }

    console.log("");

    // Summary
    const activeCount = upstream.filter((a) => a.status === "active").length;
    const disabledCount = upstream.filter(
      (a) => a.status === "disabled",
    ).length;
    console.log(
      `  📊 ${activeCount} active upstream, ${disabledCount} disabled, ${local.length} local`,
    );
    console.log("");

    // If interactive (no subcommand), prompt for action
    if (!agentsSubCommand) {
      const rl = createPrompt();
      console.log("  Actions:");
      console.log("    1) Sync agents to IDE folders");
      console.log("    2) Add a local agent");
      console.log("    3) Enable/disable an agent");
      console.log("    4) Exit");
      console.log("");
      const choice = await askQuestion(rl, "  Choose [1-4]: ");
      rl.close();

      if (choice === "1") {
        // Re-run as sync
        process.argv[2] = "agents";
        process.argv[3] = "sync";
        // Fall through won't work, so exec ourselves
        const { execSync: run } = await import("child_process");
        run(`node ${path.join(__dirname, "aire.js")} agents sync`, {
          cwd: root,
          stdio: "inherit",
        });
      } else if (choice === "2") {
        console.log("\n  Usage: aire agents add <path-to-agent-file>\n");
      } else if (choice === "3") {
        console.log(
          "\n  Usage: aire agents enable <name>  |  aire agents disable <name>\n",
        );
      }
      // else exit
    }

    process.exit(0);
  }

  /* ─── aire agents sync ─── */

  if (agentsSubCommand === "sync") {
    console.log("");
    console.log(
      "╔══════════════════════════════════════════════════════════════════╗",
    );
    console.log(
      "║                AIRE Build — Agent Sync                           ║",
    );
    console.log(
      "╚══════════════════════════════════════════════════════════════════╝",
    );
    console.log("");

    const result = syncAgentsToIde(root, TEMPLATE_ROOT);

    // Print contract warnings
    if (result.warnings.length > 0) {
      console.log("");
      console.log("\x1b[1;33m  Contract Validation Warnings:\x1b[0m");
      for (const w of result.warnings) {
        console.log(w);
      }
    }

    console.log("");
    console.log(
      `  📊 ${result.copied} file(s) copied, ${result.skipped} disabled (skipped), ${result.missing} source(s) not found`,
    );
    console.log("");
    process.exit(0);
  }

  /* ─── aire agents add <path> ─── */

  if (agentsSubCommand === "add") {
    if (!agentsArg) {
      console.log("");
      console.log("❌ Missing argument: path to agent file");
      console.log("   Usage: aire agents add <path-to-agent-file>");
      console.log("");
      process.exit(1);
    }

    const agentPath = agentsArg;
    const fullAgentPath = path.isAbsolute(agentPath)
      ? agentPath
      : path.join(root, agentPath);

    if (!fs.existsSync(fullAgentPath)) {
      console.log(`\n❌ File not found: ${agentPath}\n`);
      process.exit(1);
    }

    const agentFileName = path.basename(agentPath, path.extname(agentPath));
    const relSource = path.relative(root, fullAgentPath);

    console.log("");
    console.log(
      "╔══════════════════════════════════════════════════════════════════╗",
    );
    console.log(
      "║                AIRE Build — Add Local Agent                      ║",
    );
    console.log(
      "╚══════════════════════════════════════════════════════════════════╝",
    );
    console.log("");
    console.log(`  📄 File: ${relSource}`);
    console.log(`  🏷️  Name: ${agentFileName}`);
    console.log("");

    const rl = createPrompt();

    // Prompt for IDE targets
    console.log(
      "  Available IDE targets: claude, cursor, windsurf, github, antigravity, kiro",
    );
    const targetsInput = await askQuestion(
      rl,
      "  IDE targets (comma-separated) [claude, cursor]: ",
    );
    const ideTargets =
      targetsInput.trim() === ""
        ? ["claude", "cursor"]
        : targetsInput
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);

    // Prompt for scope
    console.log("");
    console.log("  Scope values:");
    console.log(
      "    1) artifact producer — writes AIRE deliverables (contract required)",
    );
    console.log("    2) utility — helper tasks (no contract required)");
    const scopeChoice = await askQuestion(rl, "  Scope [1]: ");
    const scope = scopeChoice === "2" ? "utility" : "artifact producer";

    rl.close();

    // Append row to the Local table in agents.md
    const newRow = `| ${agentFileName.padEnd(7)} | \`${relSource}\` | \`${ideTargets.join(", ")}\` | \`${scope}\` |`;

    // Find the placeholder row or the end of the Local table and insert
    let updatedContent;
    if (registryContent.includes("_None yet")) {
      // Replace the placeholder row
      updatedContent = registryContent.replace(
        /\|\s*_None yet[^|]*\|[^|]*\|[^|]*\|[^|]*\|/,
        newRow,
      );
    } else {
      // Append before the "### Scope values" section
      updatedContent = registryContent.replace(
        /(\n### Scope values)/,
        `\n${newRow}\n$1`,
      );
    }

    fs.writeFileSync(REGISTRY_PATH, updatedContent);

    console.log("");
    console.log(`  ✅ Registered: ${agentFileName}`);
    console.log(`     Source: ${relSource}`);
    console.log(`     IDE Targets: ${ideTargets.join(", ")}`);
    console.log(`     Scope: ${scope}`);
    console.log("");
    console.log(
      "  💡 Run \x1b[1maire agents sync\x1b[0m to copy this agent to IDE folders.",
    );
    console.log("");
    process.exit(0);
  }

  /* ─── aire agents enable / disable ─── */

  if (agentsSubCommand === "enable" || agentsSubCommand === "disable") {
    if (!agentsArg) {
      console.log("");
      console.log(`❌ Missing argument: agent name`);
      console.log(`   Usage: aire agents ${agentsSubCommand} <agent-name>`);
      console.log("");
      process.exit(1);
    }

    const targetName = agentsArg;
    const newStatus = agentsSubCommand === "enable" ? "active" : "disabled";

    console.log("");

    // Block disabling always-on agents
    if (agentsSubCommand === "disable") {
      const agent = upstream.find(
        (a) => a.agent.toLowerCase() === targetName.toLowerCase(),
      );
      if (agent && agent.status === "always-on") {
        console.log(
          `❌ Cannot disable ${targetName} — it is an always-on agent.`,
        );
        console.log(
          "   Always-on agents are always present in .agents/ regardless of registry settings.",
        );
        console.log("");
        process.exit(1);
      }
    }

    const result = setAgentStatus(registryContent, targetName, newStatus);

    if (!result.found) {
      console.log(`❌ Agent not found in registry: ${targetName}`);
      console.log("   Check the name with: aire agents list");
      console.log("");
      process.exit(1);
    }

    fs.writeFileSync(REGISTRY_PATH, result.content);
    console.log(`  ✅ ${targetName} → \x1b[1m${newStatus}\x1b[0m`);

    // On disable, remove IDE copies
    if (agentsSubCommand === "disable") {
      // Find the agent in the parsed lists to get its source filename and targets
      const agent =
        upstream.find(
          (a) => a.agent.toLowerCase() === targetName.toLowerCase(),
        ) ||
        local.find((a) => a.agent.toLowerCase() === targetName.toLowerCase());

      if (agent) {
        const fileName = path.basename(agent.source);
        let removedCount = 0;

        // Remove from .agents/
        const crossToolPath = path.join(root, ".agents", fileName);
        if (fs.existsSync(crossToolPath)) {
          fs.unlinkSync(crossToolPath);
          removedCount++;
        }

        // Remove from IDE folders
        for (const target of agent.ideTargets) {
          const targetKey = target.toLowerCase();
          const ideFolder = IDE_FOLDER_MAP[targetKey];
          if (!ideFolder) continue;

          const destPath = path.join(root, ideFolder, fileName);
          if (fs.existsSync(destPath)) {
            fs.unlinkSync(destPath);
            removedCount++;
          }
        }

        if (removedCount > 0) {
          console.log(`  🗑️  Removed ${removedCount} copy(ies)`);
        }
      }
    }

    // On enable, copy it back
    if (agentsSubCommand === "enable") {
      const agent =
        upstream.find(
          (a) => a.agent.toLowerCase() === targetName.toLowerCase(),
        ) ||
        local.find((a) => a.agent.toLowerCase() === targetName.toLowerCase());

      if (agent) {
        const sourcePath = path.join(root, agent.source);
        if (fs.existsSync(sourcePath)) {
          const fileName = path.basename(agent.source);
          let copiedCount = 0;

          // Read source and add generated marker
          const content = fs.readFileSync(sourcePath, "utf-8");
          const markedContent = addGeneratedMarker(content, agent.source);

          // Copy to .agents/
          const crossToolDest = path.join(root, ".agents", fileName);
          ensureDir(path.dirname(crossToolDest));
          fs.writeFileSync(crossToolDest, markedContent);
          copiedCount++;

          // Copy to IDE folders
          for (const target of agent.ideTargets) {
            const targetKey = target.toLowerCase();
            const ideFolder = IDE_FOLDER_MAP[targetKey];
            if (!ideFolder) continue;

            const destDir = path.join(root, ideFolder);
            ensureDir(destDir);
            const destPath = path.join(destDir, fileName);
            fs.writeFileSync(destPath, markedContent);
            copiedCount++;
          }

          if (copiedCount > 0) {
            console.log(`  📋 Copied to ${copiedCount} location(s)`);
          }
        } else {
          console.log(`  ⚠️  Source file not found: ${agent.source}`);
        }
      }
    }

    console.log("");
    process.exit(0);
  }

  // Unknown subcommand
  console.log("");
  console.log("❌ Unknown agents subcommand: " + agentsSubCommand);
  console.log("");
  console.log("Usage:");
  console.log("  aire agents              Interactive registry view");
  console.log("  aire agents list         List all registered agents");
  console.log("  aire agents sync         Copy active agents to IDE folders");
  console.log("  aire agents add <path>   Register a new local agent");
  console.log("  aire agents enable <n>   Enable an agent");
  console.log("  aire agents disable <n>  Disable an agent");
  console.log("");
  process.exit(1);
}

/* ═══════════════════════ aire cycle ═══════════════════════ */

if (mainCommand === "cycle") {
  console.log("");
  console.log(
    "╔══════════════════════════════════════════════════════════════════╗",
  );
  console.log(
    "║                AIRE Build — New Build Cycle                      ║",
  );
  console.log(
    "╚══════════════════════════════════════════════════════════════════╝",
  );
  console.log("");

  // Determine template source — prefer local, fall back to template repo
  const localTemplate = path.join(root, "build-cycles", "template");
  let templateSource;

  if (fs.existsSync(localTemplate)) {
    templateSource = localTemplate;
  } else if (fs.existsSync(BUILD_CYCLE_TEMPLATE)) {
    templateSource = BUILD_CYCLE_TEMPLATE;
    console.log(
      "   ⚠️  No local build-cycles/template/. Using template repo copy.\n",
    );
  } else {
    console.log("❌ Build cycle template not found.");
    console.log("   Run 'aire init' first to install template files.");
    process.exit(1);
  }

  const cyclesDir = path.join(root, "build-cycles");
  ensureDir(cyclesDir);

  // Show existing cycles
  const existing = fs.existsSync(cyclesDir)
    ? fs
        .readdirSync(cyclesDir, { withFileTypes: true })
        .filter((d) => d.isDirectory() && d.name !== "template")
        .map((d) => d.name)
        .sort()
    : [];

  if (existing.length > 0) {
    console.log("   Existing build cycles:");
    for (const c of existing) {
      console.log(`   • ${c}`);
    }
    console.log("");
  } else {
    console.log("   No existing build cycles found.\n");
  }

  // Determine cycle name
  const today = new Date().toISOString().split("T")[0];
  let cycleName = subArg;

  if (!cycleName) {
    const rl = createPrompt();
    cycleName = await askQuestion(
      rl,
      `   Build Cycle name (YYYY-MM-DD recommended) [default: ${today}]: `,
    );
    rl.close();
    cycleName = cycleName || today;
  }

  // Validate
  if (!/^[\w.-]+$/.test(cycleName)) {
    console.log(
      "❌ Invalid name. Use alphanumeric, hyphens, underscores, dots only.",
    );
    process.exit(1);
  }

  const targetDir = path.join(cyclesDir, cycleName);

  if (fs.existsSync(targetDir)) {
    console.log(`❌ Build cycle '${cycleName}' already exists.`);
    process.exit(1);
  }

  // Confirm
  const rl = createPrompt();
  const proceed = await askQuestion(
    rl,
    `   Create build-cycles/${cycleName}/ ? (y/n) [default: y]: `,
  );
  rl.close();

  if (proceed.toLowerCase() === "n" || proceed.toLowerCase() === "no") {
    console.log("❌ Cancelled.");
    process.exit(0);
  }

  // Copy template
  const fileCount = copyDirRecursive(templateSource, targetDir);

  console.log("");
  console.log(`   ✅ Build cycle created: build-cycles/${cycleName}/`);
  console.log(`   📦 ${fileCount} files copied from template.\n`);
  console.log("   Next steps:");
  console.log(`   1. cd build-cycles/${cycleName}`);
  console.log("   2. Update README.md with cycle goals and participants");
  console.log("   3. Add cycle-specific artifacts as the workshop progresses");
  console.log("");
  process.exit(0);
}

/* ═══════════════════════ aire status ═══════════════════════ */

if (mainCommand === "status") {
  if (detectProjectMode(root) === "sdlc") {
    runSdlcStatus(root);
    process.exit(0);
  }
  console.log("\n═══ AIRE Build — Status ═══\n");

  if (!fs.existsSync(MANIFEST_PATH)) {
    console.log("❌ TEMPLATE-MANIFEST.md not found in the AIRE Build repo.");
    process.exit(1);
  }

  const categories = parseManifest(MANIFEST_PATH, TEMPLATE_ROOT);

  // IDE prefixes to skip — .ai/ content lives inside the selected IDE folder,
  // and only the chosen IDE's files are installed
  const ideAndAiPrefixes = [
    ".ai/",
    ".claude/",
    ".cursor/",
    ".windsurf/",
    ".agent/",
    ".kiro/",
  ];

  function isIdeOrAiFile(filePath) {
    return ideAndAiPrefixes.some((p) => filePath.startsWith(p));
  }

  // Check which files exist locally (skip .ai/ and IDE-specific files)
  for (const [category, files] of Object.entries(categories)) {
    const relevantFiles = files.filter((f) => !isIdeOrAiFile(f));
    let present = 0;
    let missing = 0;

    for (const f of relevantFiles) {
      if (fs.existsSync(path.join(root, f))) {
        present++;
      } else {
        missing++;
      }
    }

    const icon =
      missing === 0 ? "✅" : missing === relevantFiles.length ? "❌" : "⚠️ ";
    console.log(
      `${icon} ${category}: ${present}/${relevantFiles.length} files present`,
    );

    if (missing > 0 && missing < relevantFiles.length) {
      for (const f of relevantFiles) {
        if (!fs.existsSync(path.join(root, f))) {
          console.log(`      missing: ${f}`);
        }
      }
    }
  }

  // Check build cycles
  const cyclesDir = path.join(root, "build-cycles");
  if (fs.existsSync(cyclesDir)) {
    const cycles = fs
      .readdirSync(cyclesDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== "template")
      .map((d) => d.name)
      .sort();

    console.log(`\n📋 Build cycles: ${cycles.length}`);
    for (const c of cycles) {
      console.log(`   • ${c}`);
    }
  }

  console.log("");
  process.exit(0);
}

/* ═══════════════════════ aire read ═══════════════════════ */

if (mainCommand === "read") {
  const filePath = args[1];

  if (!filePath || filePath === "--help" || filePath === "-h") {
    console.log("\n=== AIRE Build — Read Reference Document ===\n");
    console.log("Usage:");
    console.log("  aire read <path-to-file>");
    console.log("");
    console.log("Supported Formats:");
    console.log("  .docx - Microsoft Word documents");
    console.log("  .pdf  - PDF documents");
    console.log("");
    console.log("Examples:");
    console.log("  aire read ./requirements.pdf");
    console.log("  aire read ./architecture.docx");
    console.log("  aire read /absolute/path/to/design-spec.pdf");
    console.log("");
    console.log("Description:");
    console.log(
      "  Extracts text from .docx or .pdf files and saves as a .md file",
    );
    console.log("  in the context-solution/ folder of the current project.");
    console.log(
      "  The output filename matches the source filename with a .md extension.",
    );
    console.log("");
    process.exit(0);
  }

  const fullPath = path.isAbsolute(filePath)
    ? filePath
    : path.join(root, filePath);

  if (!fs.existsSync(fullPath)) {
    console.log(`❌ File not found: ${filePath}`);
    process.exit(1);
  }

  const ext = path.extname(fullPath).toLowerCase();
  if (ext !== ".docx" && ext !== ".pdf") {
    console.log(`❌ Unsupported file format: ${ext}`);
    console.log("   Only .docx and .pdf files are supported.");
    process.exit(1);
  }

  console.log("");
  console.log(
    "╔══════════════════════════════════════════════════════════════════╗",
  );
  console.log(
    "║              AIRE Build — Read Reference Document                ║",
  );
  console.log(
    "╚══════════════════════════════════════════════════════════════════╝",
  );
  console.log("");
  console.log(`📄 Source: ${filePath}`);

  try {
    const projectMode = detectProjectMode(root);
    if (projectMode === "sdlc") {
      await runSdlcRead(root, fullPath, readDocument);
      process.exit(0);
    }
    const content = await readDocument(fullPath);

    // Ensure context-solution/ exists
    const outputDir = path.join(root, "context-solution");
    ensureDir(outputDir);

    // Build output path: same basename, .md extension
    const baseName = path.basename(fullPath, ext);
    const outputPath = path.join(outputDir, `${baseName}.md`);

    // Write the markdown file
    const header = `# ${baseName}\n\n> Converted from \`${path.basename(fullPath)}\` on ${new Date().toISOString().split("T")[0]}\n\n---\n\n`;
    fs.writeFileSync(outputPath, header + content);

    console.log(`✅ Converted to Markdown`);
    console.log(`📁 Saved to: context-solution/${baseName}.md`);
    console.log("");
    console.log("─".repeat(66));
    console.log("📋 CONTENT PREVIEW (first 40 lines):");
    console.log("─".repeat(66));

    const previewLines = content.split("\n").slice(0, 40);
    console.log(previewLines.join("\n"));
    if (content.split("\n").length > 40) {
      console.log(`\n   ... (${content.split("\n").length - 40} more lines)`);
    }

    console.log("─".repeat(66));
    console.log("");
    console.log(`💡 Full content saved to context-solution/${baseName}.md`);
    console.log("");
  } catch (error) {
    console.log(`❌ Error reading file: ${error.message}`);
    process.exit(1);
  }

  process.exit(0);
}

/* ═══════════════════════ aire ai read ═══════════════════════ */

if (mainCommand === "ai" && subArg === "read") {
  const filePath = args[2];

  if (!filePath || filePath === "--help" || filePath === "-h") {
    console.log("\n=== AIRE Build — AI Read (In-Place) ===\n");
    console.log("Usage:");
    console.log("  aire ai read <path-to-file>");
    console.log("");
    console.log("Supported Formats:");
    console.log("  .docx - Microsoft Word documents");
    console.log("  .pdf  - PDF documents");
    console.log("");
    console.log("Examples:");
    console.log("  aire ai read context-project/architecture.docx");
    console.log("");
    console.log("Description:");
    console.log(
      "  Extracts text from .docx or .pdf files and saves as a .md file",
    );
    console.log("  in the SAME directory as the source file.");
    console.log("  Unlike 'aire read' which saves to context-solution/.");
    console.log("");
    process.exit(0);
  }

  const fullPath = path.isAbsolute(filePath)
    ? filePath
    : path.join(root, filePath);

  if (!fs.existsSync(fullPath)) {
    console.log(`❌ File not found: ${filePath}`);
    process.exit(1);
  }

  const ext = path.extname(fullPath).toLowerCase();
  if (ext !== ".docx" && ext !== ".pdf") {
    console.log(`❌ Unsupported file format: ${ext}`);
    console.log("   Only .docx and .pdf files are supported.");
    process.exit(1);
  }

  console.log("");
  console.log(`📄 Source: ${filePath}`);

  try {
    const content = await readDocument(fullPath);

    // Save in the same directory as the source file
    const sourceDir = path.dirname(fullPath);
    const baseName = path.basename(fullPath, ext);
    const outputPath = path.join(sourceDir, `${baseName}.md`);

    const header = `# ${baseName}\n\n> Converted from \`${path.basename(fullPath)}\` on ${new Date().toISOString().split("T")[0]}\n\n---\n\n`;
    fs.writeFileSync(outputPath, header + content);

    const relOutput = path.relative(root, outputPath);
    console.log(`✅ Converted to Markdown`);
    console.log(`📁 Saved to: ${relOutput}`);
    console.log("");
    console.log("─".repeat(66));
    console.log("📋 CONTENT PREVIEW (first 40 lines):");
    console.log("─".repeat(66));

    const previewLines = content.split("\n").slice(0, 40);
    console.log(previewLines.join("\n"));
    if (content.split("\n").length > 40) {
      console.log(`\n   ... (${content.split("\n").length - 40} more lines)`);
    }

    console.log("─".repeat(66));
    console.log("");
    console.log(`💡 Full content saved to ${relOutput}`);
    console.log("");
  } catch (error) {
    console.log(`❌ Error reading file: ${error.message}`);
    process.exit(1);
  }

  process.exit(0);
}

/* ═══════════════════════ aire check ═══════════════════════ */

if (mainCommand === "check") {
  const checkSubCommand = subArg;

  const CHECKS = {
    sync: { label: "Agent sync", fn: () => runAgentSync(root, args.slice(2)) },
    registry: {
      label: "Registry integrity",
      fn: () => runRegistryIntegrity(root, args.slice(2)),
    },
    onboarding: {
      label: "Downstream onboarding",
      fn: () => runDownstreamOnboarding(root),
    },
    manifest: {
      label: "Manifest completeness",
      fn: () => runManifestCompleteness(root),
    },
  };

  if (checkSubCommand === "--help" || checkSubCommand === "-h") {
    console.log("\n=== AIRE Build — Structural Enforcement Checks ===\n");
    console.log("Usage:");
    console.log("  aire check                 Run all applicable checks");
    console.log(
      "  aire check sync            Agent sync (.ai/agents/ vs IDE copies)",
    );
    console.log(
      "  aire check registry        Registry integrity (agents.TEMPLATE.md vs disk)",
    );
    console.log(
      "  aire check onboarding      Downstream onboarding validation",
    );
    console.log(
      "  aire check manifest        TEMPLATE-MANIFEST.md completeness",
    );
    console.log("");
    console.log("Options:");
    console.log(
      "  --staged                   Only check staged files (sync, registry)",
    );
    console.log("");
    process.exit(0);
  }

  if (checkSubCommand && !CHECKS[checkSubCommand]) {
    console.log(`\nUnknown check: ${checkSubCommand}`);
    console.log("Available checks: sync, registry, onboarding, manifest");
    console.log("Run 'aire check --help' for details.\n");
    process.exit(1);
  }

  // Run a single check or all checks
  const checksToRun = checkSubCommand
    ? [[checkSubCommand, CHECKS[checkSubCommand]]]
    : Object.entries(CHECKS);

  let overall = 0;
  const results = [];

  for (const [name, { label, fn }] of checksToRun) {
    const code = fn();
    results.push({ name, label, pass: code === 0 });
    if (code !== 0) overall = 1;
  }

  // Summary when running all checks
  if (!checkSubCommand && results.length > 1) {
    console.log("");
    console.log("─".repeat(50));
    console.log("  CHECK SUMMARY");
    console.log("─".repeat(50));
    for (const { label, pass } of results) {
      console.log(`  ${pass ? "PASS" : "FAIL"}  ${label}`);
    }
    console.log("─".repeat(50));
    console.log("");
  }

  process.exit(overall);
}

/* ═══════════════════════ aire update ═══════════════════════ */

if (mainCommand === "update") {
  if (detectProjectMode(root) !== "sdlc") {
    console.log(
      "❌ 'aire update' is only available in AIRE SDLC Agentic Framework projects.",
    );
    console.log("   (No SPEC/ directory found in this project.)");
    console.log("   For AIRE Build projects, use: aire sync");
    process.exit(1);
  }

  const helpers = {
    createPrompt,
    askQuestion,
    ensureDir,
    copyTemplateFile: (relPath, srcRoot, destRoot) =>
      copyTemplateFile(relPath, srcRoot, destRoot),
    configureAtlassianMCP,
    configureCursorAtlassianMCP,
    configureClaudeAtlassianMCP,
    configureWindsurfAtlassianMCP,
    configureAntigravityAtlassianMCP,
    configureKiroAtlassianMCP,
    configureCodexAtlassianMCP,
  };
  await runSdlcUpdate(root, SDLC_TEMPLATES_ROOT, forceMode, helpers);
  process.exit(0);
}

/* ═══════════════════════ aire next-number / aire next ═══════════════════════ */

if (mainCommand === "next-number" || mainCommand === "next") {
  if (detectProjectMode(root) !== "sdlc") {
    console.log(
      "❌ 'aire next-number' is only available in AIRE SDLC Agentic Framework projects.",
    );
    console.log("   (No SPEC/ directory found in this project.)");
    process.exit(1);
  }

  runSdlcNextNumber(root);
  process.exit(0);
}

/* ═══════════════════════ aire help ═══════════════════════ */

console.log("AIRE CLI — AIRE Build & AIRE SDLC Agentic Framework\n");
console.log("Usage:");
console.log(
  "  aire init                  Initialize project — prompts for AIRE Build or AIRE SDLC",
);
console.log(
  "      --force                Overwrite existing files without prompting",
);
console.log("      --skip-prompts         Skip customization prompts");
console.log("      --skip-ide             Skip IDE configuration");
console.log(
  "      --skip-sdlc            Skip AI-Native SDLC agent framework installation (AIRE Build only)",
);
console.log("");
console.log("─── AIRE Build commands ────────────────────────────────────────");
console.log("");
console.log(
  "  aire sync [action]         Sync template updates from local repo (interactive if no action)",
);
console.log(
  "      status                 Show which files diverged from template",
);
console.log("      diff                   Review diffs for customizable files");
console.log(
  "      sync                   Copy all must-sync files from template repo",
);
console.log("");
console.log(
  "  aire agents [action]       Manage agent registry (list, sync, add, enable, disable)",
);
console.log("      list                   Show all registered agents");
console.log("      sync                   Copy active agents to IDE folders");
console.log("      add <path>             Register a new local agent");
console.log("      enable/disable <name>  Toggle agent status");
console.log("");
console.log(
  "  aire check [name]          Run structural enforcement checks (sync, registry, onboarding, manifest)",
);
console.log(
  "      --staged               Only check staged files (sync, registry)",
);
console.log("");
console.log(
  "  aire cycle [name]          Scaffold a new Build Cycle directory",
);
console.log(
  "                             Defaults to today's date (YYYY-MM-DD)",
);
console.log("");
console.log("─── AIRE SDLC Agentic Framework commands ───────────────────────");
console.log("");
console.log(
  "  aire update                Re-run SDLC init to pull latest agents/workflows/rulebooks",
);
console.log(
  "  aire next-number           Show next available epic/story numbers from SPEC/",
);
console.log("");
console.log("─── Shared commands ─────────────────────────────────────────────");
console.log("");
console.log(
  "  aire read <path>           Read a .pdf or .docx file and save as .md",
);
console.log(
  "                             AIRE Build: saves to context-solution/<filename>.md",
);
console.log(
  "                             AIRE SDLC:  saves to SPEC/references/<filename>.md",
);
console.log(
  "  aire ai read <path>        Same as above but saves .md next to the source file",
);
console.log("");
console.log(
  "  aire status                Quick check of installed files (auto-detects project type)",
);
console.log("");
console.log("Setup:");
console.log("  1. git clone <aire-build-repo-url>");
console.log("  2. cd aire-build && npm install && npm link");
console.log("  3. cd your-project && aire init");
console.log("");
console.log("To update template (AIRE Build):");
console.log("  cd aire-build && git pull");
console.log("  cd your-project && aire sync sync");
console.log("");
console.log("To update (AIRE SDLC Agentic Framework):");
console.log("  cd aire-build && git pull");
console.log("  cd your-project && aire update");
console.log("");
