import fs from "fs";
import path from "path";

/**
 * Parse implementation-plan.md and split into individual story files
 * Format: epic-{epicNum}-story-{storyNum}.md
 * 
 * @param {string} planPath - Path to implementation-plan.md
 * @param {string} outputDir - Directory to output story files (defaults to docs/plans/stories/)
 * @returns {object} - Summary of created files
 */
export function splitImplementationPlan(planPath, outputDir = null) {
  // Read the implementation plan
  if (!fs.existsSync(planPath)) {
    throw new Error(`Implementation plan not found: ${planPath}`);
  }

  const content = fs.readFileSync(planPath, "utf-8");

  // Determine output directory
  const planDir = path.dirname(planPath);
  const storiesDir = outputDir || path.join(planDir, "stories");

  // Ensure stories directory exists
  if (!fs.existsSync(storiesDir)) {
    fs.mkdirSync(storiesDir, { recursive: true });
  }

  // Parse the plan into epics and stories
  const { epics, metadata } = parseImplementationPlan(content);

  // Create individual story files
  const createdFiles = [];

  epics.forEach((epic, epicIndex) => {
    const epicNum = epicIndex + 1;

    epic.stories.forEach((story, storyIndex) => {
      const storyNum = storyIndex + 1;
      const storyId = `${epicNum}.${storyNum}`;

      // Sanitize story title for filename
      const sanitizedTitle = story.title
        .replace(/[^a-zA-Z0-9\s-]/g, '') // Remove special chars
        .replace(/\s+/g, '-') // Replace spaces with hyphens
        .replace(/-+/g, '-') // Replace multiple hyphens with single
        .substring(0, 50); // Limit length

      const fileName = `epic-${epicNum}-story-${storyNum}-${sanitizedTitle}.md`;
      const filePath = path.join(storiesDir, fileName);

      // Generate story file content
      const storyContent = generateStoryFile(story, epic, storyId, metadata);

      // Write story file
      fs.writeFileSync(filePath, storyContent, "utf-8");
      createdFiles.push({
        path: filePath,
        epic: epicNum,
        story: storyNum,
        title: story.title
      });
    });
  });

  return {
    totalEpics: epics.length,
    totalStories: createdFiles.length,
    files: createdFiles,
    outputDir: storiesDir
  };
}

/**
 * Parse implementation plan content into structured data
 */
function parseImplementationPlan(content) {
  const lines = content.split('\n');

  // Extract metadata (title, date, etc.)
  const metadata = extractMetadata(lines);

  // Extract epics and their stories
  const epics = [];
  let currentEpic = null;
  let currentStory = null;
  let currentSection = null;
  let inCodeBlock = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();

    // Match Epic header: # Epic N: [Epic Name] OR ## Epic N: [Epic Name]
    const epicMatch = trimmedLine.match(/^#{1,2}\s+Epic\s+(\d+):\s+(.+)$/i);
    if (epicMatch) {
      // Save previous epic if exists
      if (currentStory && currentEpic) {
        currentEpic.stories.push(currentStory);
      }
      if (currentEpic) {
        epics.push(currentEpic);
      }

      // Start new epic
      currentEpic = {
        number: parseInt(epicMatch[1]),
        title: epicMatch[2].trim(),
        objective: '',
        goal: '',
        owner: '',
        systemPrompt: '',
        prerequisites: [],
        completionCriteria: [],
        stories: []
      };
      currentStory = null;
      currentSection = null;
      inCodeBlock = false;
      continue;
    }

    // Match Story header: ## Story N.M: [Story Name] OR ### Story N.M: [Story Name]
    const storyMatch = trimmedLine.match(/^#{2,3}\s+Story\s+([\d.]+):\s+(.+)$/i);
    if (storyMatch && currentEpic) {
      // Save previous story if exists
      if (currentStory) {
        currentEpic.stories.push(currentStory);
      }

      // Start new story
      currentStory = {
        id: storyMatch[1],
        title: storyMatch[2].trim(),
        objective: '',
        estimatedTime: '',
        prerequisites: [],
        context: '',
        contextRequired: [],
        actionItems: [],
        testRequirements: '',
        acceptanceCriteria: [],
        outOfScope: [],
        rawContent: [] // Capture all content for flexibility
      };
      currentSection = null;
      inCodeBlock = false;
      continue;
    }

    // Track code blocks
    if (trimmedLine.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
    }

    // Handle system prompt code block specially
    if (currentEpic && !currentStory && currentSection === 'systemPrompt') {
      if (trimmedLine.startsWith('```')) {
        if (inCodeBlock) {
          // Starting code block
          continue;
        } else {
          // Ending code block
          currentSection = null;
          continue;
        }
      } else if (inCodeBlock) {
        currentEpic.systemPrompt += line + '\n';
        continue;
      }
    }

    // For story content, capture EVERYTHING including code blocks in rawContent
    // For epic-level content (outside stories), skip code blocks for parsing
    if (inCodeBlock && !currentStory) {
      continue;
    }

    // Extract epic-level information
    if (currentEpic && !currentStory) {
      if (trimmedLine.match(/^\*\*Objective\*\*/i)) {
        currentEpic.objective = extractValue(trimmedLine);
      } else if (trimmedLine.match(/^\*\*Goal\*\*/i)) {
        currentEpic.goal = extractValue(trimmedLine);
      } else if (trimmedLine.match(/^\*\*Owner\*\*/i)) {
        currentEpic.owner = extractValue(trimmedLine);
      } else if (trimmedLine.match(/^\*\*(Epic\s+)?System\s+Prompt\*\*/i)) {
        currentSection = 'systemPrompt';
        currentEpic.systemPrompt = '';
      } else if (trimmedLine.match(/^\*\*Prerequisites\*\*/i)) {
        currentSection = 'epicPrerequisites';
      } else if (trimmedLine.match(/^\*\*Epic\s+Completion\s+(Criteria|Checklist)\*\*/i)) {
        currentSection = 'completionCriteria';
      } else if (currentSection === 'epicPrerequisites' && trimmedLine.match(/^-\s+\[\s*\]/)) {
        currentEpic.prerequisites.push(trimmedLine.replace(/^-\s+\[\s*\]\s*/, '').trim());
      } else if (currentSection === 'epicPrerequisites' && trimmedLine.match(/^-\s+/)) {
        const item = trimmedLine.replace(/^-\s+/, '').trim();
        if (item) currentEpic.prerequisites.push(item);
      } else if (currentSection === 'completionCriteria' && trimmedLine.match(/^-\s+\[\s*\]/)) {
        currentEpic.completionCriteria.push(trimmedLine.replace(/^-\s+\[\s*\]\s*/, '').trim());
      } else if (currentSection === 'completionCriteria' && trimmedLine.match(/^-\s+/)) {
        const item = trimmedLine.replace(/^-\s+/, '').trim();
        if (item) currentEpic.completionCriteria.push(item);
      }
    }

    // Extract story-level information
    if (currentStory) {
      // Capture raw content for full fidelity
      if (trimmedLine && !trimmedLine.match(/^#{1,3}\s+Story\s+[\d.]+:/i)) {
        currentStory.rawContent.push(line);
      }

      if (trimmedLine.match(/^\*\*Objective\*\*/i)) {
        currentStory.objective = extractValue(trimmedLine);
      } else if (trimmedLine.match(/^\*\*Estimated\s+Time\*\*/i)) {
        currentStory.estimatedTime = extractValue(trimmedLine);
      } else if (trimmedLine.match(/^\*\*Prerequisites\*\*/i)) {
        currentSection = 'prerequisites';
      } else if (trimmedLine.match(/^\*\*Context\*\*/i)) {
        currentSection = 'context';
      } else if (trimmedLine.match(/^\*\*Context\s+Required\*\*/i)) {
        currentSection = 'contextRequired';
      } else if (trimmedLine.match(/^\*\*Action\s+Items\*\*/i)) {
        currentSection = 'actionItems';
      } else if (trimmedLine.match(/^\*\*Test\s+Requirements\*\*/i)) {
        currentSection = 'testRequirements';
      } else if (trimmedLine.match(/^\*\*Acceptance\s+Criteria\*\*/i)) {
        currentSection = 'acceptanceCriteria';
      } else if (trimmedLine.match(/^\*\*(Explicitly\s+)?OUT\s+of\s+SCOPE\*\*/i)) {
        currentSection = 'outOfScope';
      } else if (currentSection === 'prerequisites' && trimmedLine.match(/^-\s+\[\s*\]/)) {
        const item = trimmedLine.replace(/^-\s+\[\s*\]\s*/, '').trim();
        currentStory.prerequisites.push(item);
      } else if (currentSection === 'prerequisites' && trimmedLine.match(/^-\s+/)) {
        const item = trimmedLine.replace(/^-\s+/, '').trim();
        if (item) currentStory.prerequisites.push(item);
      } else if (currentSection === 'acceptanceCriteria' && trimmedLine.match(/^-\s+[✅❌]/)) {
        const item = trimmedLine.replace(/^-\s+[✅❌]\s*/, '').trim();
        currentStory.acceptanceCriteria.push(item);
      } else if (currentSection === 'acceptanceCriteria' && trimmedLine.match(/^-\s+\[\s*\]/)) {
        const item = trimmedLine.replace(/^-\s+\[\s*\]\s*/, '').trim();
        currentStory.acceptanceCriteria.push(item);
      } else if (currentSection === 'actionItems' && trimmedLine.match(/^\d+\.\s+\[\s*\]/)) {
        const item = trimmedLine.replace(/^\d+\.\s+\[\s*\]\s*/, '').trim();
        currentStory.actionItems.push(item);
      } else if (currentSection === 'actionItems' && trimmedLine.match(/^-\s+\[\s*\]/)) {
        const item = trimmedLine.replace(/^-\s+\[\s*\]\s*/, '').trim();
        currentStory.actionItems.push(item);
      } else if (currentSection === 'contextRequired' && trimmedLine.match(/^-\s+/)) {
        const item = trimmedLine.replace(/^-\s+/, '').trim();
        if (item) currentStory.contextRequired.push(item);
      } else if (currentSection === 'outOfScope' && trimmedLine.match(/^-\s+[❌]/)) {
        const item = trimmedLine.replace(/^-\s+[❌]\s*/, '').trim();
        if (item) currentStory.outOfScope.push(item);
      } else if (currentSection === 'outOfScope' && trimmedLine.match(/^-\s+/)) {
        const item = trimmedLine.replace(/^-\s+/, '').trim();
        if (item) currentStory.outOfScope.push(item);
      }
    }
  }

  // Save final story and epic
  if (currentStory && currentEpic) {
    currentEpic.stories.push(currentStory);
  }
  if (currentEpic) {
    epics.push(currentEpic);
  }

  return { epics, metadata };
}

/**
 * Extract metadata from the plan header
 */
function extractMetadata(lines) {
  const metadata = {
    title: '',
    date: '',
    author: '',
    status: '',
    objective: ''
  };

  for (let i = 0; i < Math.min(50, lines.length); i++) {
    const line = lines[i];

    if (line.startsWith('# Implementation Plan')) {
      metadata.title = line.replace(/^#\s+/, '').trim();
    } else if (line.match(/^\*\*Date\*\*/i)) {
      metadata.date = extractValue(line);
    } else if (line.match(/^\*\*Author\*\*/i)) {
      metadata.author = extractValue(line);
    } else if (line.match(/^\*\*Status\*\*/i)) {
      metadata.status = extractValue(line);
    } else if (line.match(/^\*\*Objective\*\*/i)) {
      metadata.objective = extractValue(line);
    }
  }

  return metadata;
}

/**
 * Extract value from "**Key**: Value" format
 */
function extractValue(line) {
  const match = line.match(/^\*\*[^*]+\*\*:\s*(.+)$/);
  return match ? match[1].trim() : '';
}

/**
 * Generate individual story file content
 */
function generateStoryFile(story, epic, storyId, metadata) {
  const lines = [];

  lines.push(`# Story ${storyId}: ${story.title}`);
  lines.push('');
  lines.push(`**Epic**: Epic ${epic.number} - ${epic.title}`);
  lines.push(`**Story ID**: ${storyId}`);
  lines.push(`**Date**: ${metadata.date || new Date().toISOString().split('T')[0]}`);
  lines.push('');
  lines.push('---');
  lines.push('');

  // Full Epic Context at the top
  lines.push(`## Epic ${epic.number}: ${epic.title.toUpperCase()}`);
  lines.push('');
  if (epic.owner) {
    lines.push(`**Owner**: ${epic.owner}`);
    lines.push('');
  }
  if (epic.goal) {
    lines.push(`**Goal**: ${epic.goal}`);
    lines.push('');
  }
  if (epic.objective) {
    lines.push(`**Objective**: ${epic.objective}`);
    lines.push('');
  }
  if (epic.prerequisites && epic.prerequisites.length > 0) {
    lines.push('**Prerequisites**:');
    epic.prerequisites.forEach(prereq => {
      lines.push(`- ${prereq}`);
    });
    lines.push('');
  }
  if (epic.completionCriteria && epic.completionCriteria.length > 0) {
    lines.push('**Epic Completion Criteria**:');
    epic.completionCriteria.forEach(criteria => {
      lines.push(`- ${criteria}`);
    });
    lines.push('');
  }
  if (epic.systemPrompt) {
    lines.push('**System Prompt**:');
    lines.push('```');
    lines.push(epic.systemPrompt.trim());
    lines.push('```');
    lines.push('');
  }
  lines.push('---');
  lines.push('');

  // Use raw content if available (preserves all original formatting and sections)
  if (story.rawContent && story.rawContent.length > 0) {
    // Clean up the raw content - remove the story header line since we already added it
    const contentLines = story.rawContent.join('\n').split('\n');
    let startIndex = 0;

    // Skip the story header line if it exists (### Story X.Y:)
    for (let i = 0; i < contentLines.length; i++) {
      const trimmed = contentLines[i].trim();
      if (trimmed.startsWith('###') && trimmed.match(/Story\s+[\d.]+:/)) {
        startIndex = i + 1;
        // Also skip the next empty line if it exists
        if (i + 1 < contentLines.length && contentLines[i + 1].trim() === '') {
          startIndex = i + 2;
        }
        break;
      }
    }

    const cleanContent = contentLines.slice(startIndex).join('\n').trim();
    lines.push(cleanContent);
    lines.push('');
  } else {
    // Fallback to structured content if raw content not available

    // Story Objective
    if (story.objective) {
      lines.push('## Objective');
      lines.push('');
      lines.push(story.objective);
      lines.push('');
    }

    // Estimated Time
    if (story.estimatedTime) {
      lines.push(`**Time Estimate**: ${story.estimatedTime}`);
      lines.push('');
    }

    // Prerequisites
    if (story.prerequisites && story.prerequisites.length > 0) {
      lines.push('## Prerequisites');
      lines.push('');
      story.prerequisites.forEach(item => {
        lines.push(`- ${item}`);
      });
      lines.push('');
    }

    // Context Required / Context Files to Read
    if (story.contextRequired && story.contextRequired.length > 0) {
      lines.push('## Context Files to Read');
      lines.push('');
      story.contextRequired.forEach(item => {
        lines.push(`- ${item}`);
      });
      lines.push('');
    }

    // Patterns to Follow
    if (story.patterns && story.patterns.length > 0) {
      lines.push('## Patterns to Follow');
      lines.push('');
      story.patterns.forEach(pattern => {
        lines.push(`- ${pattern}`);
      });
      lines.push('');
    }

    // Action Items / Implementation Steps
    if (story.actionItems && story.actionItems.length > 0) {
      lines.push('## Implementation Steps');
      lines.push('');
      story.actionItems.forEach((item, idx) => {
        lines.push(`${idx + 1}. ${item}`);
      });
      lines.push('');
    }

    // Test Requirements
    if (story.testRequirements && story.testRequirements.length > 0) {
      lines.push('## Test Requirements');
      lines.push('');
      story.testRequirements.forEach(test => {
        lines.push(test);
      });
      lines.push('');
    }

    // Quality Checks
    if (story.qualityChecks && story.qualityChecks.length > 0) {
      lines.push('## Quality Checks');
      lines.push('');
      story.qualityChecks.forEach(check => {
        lines.push(`- ${check}`);
      });
      lines.push('');
    }

    // Acceptance Criteria
    if (story.acceptanceCriteria && story.acceptanceCriteria.length > 0) {
      lines.push('## Acceptance Criteria');
      lines.push('');
      story.acceptanceCriteria.forEach(item => {
        lines.push(`- ${item}`);
      });
      lines.push('');
    }

    // Out of Scope
    if (story.outOfScope && story.outOfScope.length > 0) {
      lines.push('## Explicitly OUT of Scope');
      lines.push('');
      story.outOfScope.forEach(item => {
        lines.push(`- ${item}`);
      });
      lines.push('');
    }

    // Completion Evidence
    if (story.completionEvidence && story.completionEvidence.length > 0) {
      lines.push('## Completion Evidence');
      lines.push('');
      lines.push('When complete, provide:');
      story.completionEvidence.forEach(evidence => {
        lines.push(`- ${evidence}`);
      });
      lines.push('');
    }
  }

  // Back Reference
  lines.push('---');
  lines.push('');
  lines.push('## References');
  lines.push('');
  lines.push('- **Full Plan**: `docs/plans/implementation-plan.md`');
  lines.push(`- **Epic ${epic.number}**: ${epic.title}`);
  lines.push(`- **Owner**: ${epic.owner || 'DEV'}`);
  lines.push('');

  return lines.join('\n');
}

/**
 * Get list of all story files in the stories directory
 */
export function listStoryFiles(storiesDir) {
  if (!fs.existsSync(storiesDir)) {
    return [];
  }

  const files = fs.readdirSync(storiesDir)
    .filter(f => f.match(/^epic-\d+-story-\d+.*\.md$/))
    .sort((a, b) => {
      const aMatch = a.match(/epic-(\d+)-story-(\d+)/);
      const bMatch = b.match(/epic-(\d+)-story-(\d+)/);
      if (!aMatch || !bMatch) return 0;

      const aEpic = parseInt(aMatch[1]);
      const bEpic = parseInt(bMatch[1]);
      const aStory = parseInt(aMatch[2]);
      const bStory = parseInt(bMatch[2]);

      if (aEpic !== bEpic) return aEpic - bEpic;
      return aStory - bStory;
    });

  return files.map(f => {
    const match = f.match(/epic-(\d+)-story-(\d+)/);
    return {
      filename: f,
      path: path.join(storiesDir, f),
      epic: parseInt(match[1]),
      story: parseInt(match[2])
    };
  });
}

/**
 * Find the last epic and story numbers from implementation plan and story files
 * Checks both:
 * 1. implementation-plan.md for epic/story numbers
 * 2. docs/plans/stories/ directory for story files
 * 
 * @param {string} root - Project root directory
 * @returns {object} - { lastEpic, lastStory, source, details }
 */
export function findLastEpicStoryNumbers(root) {
  const result = {
    lastEpic: 0,
    lastStory: 0,
    source: 'none',
    details: []
  };

  // Check 1: Look for implementation-plan.md
  const planPath = path.join(root, "docs", "plans", "implementation-plan.md");
  if (fs.existsSync(planPath)) {
    try {
      const content = fs.readFileSync(planPath, "utf-8");
      const { epics } = parseImplementationPlan(content);

      if (epics.length > 0) {
        // Find highest epic number
        const maxEpic = Math.max(...epics.map(e => e.number));

        // Find highest story number (format: N.M where N is epic, M is story)
        let maxStoryInLastEpic = 0;
        const lastEpic = epics.find(e => e.number === maxEpic);

        if (lastEpic && lastEpic.stories.length > 0) {
          lastEpic.stories.forEach(story => {
            const storyMatch = story.id.match(/^(\d+)\.(\d+)$/);
            if (storyMatch) {
              const storyNum = parseInt(storyMatch[2]);
              maxStoryInLastEpic = Math.max(maxStoryInLastEpic, storyNum);
            }
          });
        }

        result.lastEpic = maxEpic;
        result.lastStory = maxStoryInLastEpic;
        result.source = 'implementation-plan.md';
        result.details.push(`Found Epic ${maxEpic} with ${lastEpic?.stories.length || 0} stories`);
        if (maxStoryInLastEpic > 0) {
          result.details.push(`Last story: ${maxEpic}.${maxStoryInLastEpic}`);
        }
      }
    } catch (error) {
      result.details.push(`Error reading implementation-plan.md: ${error.message}`);
    }
  }

  // Check 2: Look for story files in docs/plans/stories/
  const storiesDir = path.join(root, "docs", "plans", "stories");
  if (fs.existsSync(storiesDir)) {
    const storyFiles = listStoryFiles(storiesDir);

    if (storyFiles.length > 0) {
      // Find highest epic and story numbers from filenames
      const maxEpicFromFiles = Math.max(...storyFiles.map(f => f.epic));
      const storiesInLastEpic = storyFiles.filter(f => f.epic === maxEpicFromFiles);
      const maxStoryFromFiles = Math.max(...storiesInLastEpic.map(f => f.story));

      // Use the higher numbers between plan and files
      if (maxEpicFromFiles > result.lastEpic) {
        result.lastEpic = maxEpicFromFiles;
        result.lastStory = maxStoryFromFiles;
        result.source = 'story-files';
        result.details.push(`Found ${storyFiles.length} story files in docs/plans/stories/`);
        result.details.push(`Last story file: epic-${maxEpicFromFiles}-story-${maxStoryFromFiles}`);
      } else if (maxEpicFromFiles === result.lastEpic && maxStoryFromFiles > result.lastStory) {
        result.lastStory = maxStoryFromFiles;
        result.source = 'both (files have higher story number)';
        result.details.push(`Story files also exist with story ${maxEpicFromFiles}.${maxStoryFromFiles}`);
      }
    }
  }

  return result;
}

/**
 * Suggest next epic and story numbers based on current state
 * 
 * @param {string} root - Project root directory
 * @returns {object} - { nextEpic, nextStory, recommendation, current }
 */
export function suggestNextNumbers(root) {
  const current = findLastEpicStoryNumbers(root);

  let recommendation = '';
  let nextEpic = 1;
  let nextStory = 1;

  if (current.lastEpic === 0) {
    recommendation = 'No existing epics/stories found. Starting fresh from Epic 1, Story 1.1';
    nextEpic = 1;
    nextStory = 1;
  } else {
    recommendation = `Continue from last epic/story: Epic ${current.lastEpic}, Story ${current.lastEpic}.${current.lastStory}`;
    nextEpic = current.lastEpic;
    nextStory = current.lastStory + 1;
  }

  return {
    nextEpic,
    nextStory,
    nextStoryId: `${nextEpic}.${nextStory}`,
    recommendation,
    current: {
      lastEpic: current.lastEpic,
      lastStory: current.lastStory,
      lastStoryId: current.lastEpic > 0 ? `${current.lastEpic}.${current.lastStory}` : 'none',
      source: current.source,
      details: current.details
    }
  };
}
