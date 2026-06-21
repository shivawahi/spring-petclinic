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

/**
 * Read a DOCX file and convert to markdown
 */
async function readDocx(filePath) {
  const mammoth = await import("mammoth");
  const result = await mammoth.default.convertToMarkdown({ path: filePath });
  return result.value;
}

/**
 * Read a PDF file and extract text as markdown
 */
async function readPdf(filePath) {
  const { PDFParse } = await import("pdf-parse");
  const buffer = fs.readFileSync(filePath);
  const parser = new PDFParse({ data: new Uint8Array(buffer) });
  await parser.load();
  const result = await parser.getText();
  parser.destroy();
  return result.text;
}

/**
 * Read a .docx or .pdf file and return its content as markdown text.
 *
 * @param {string} filePath - Absolute path to the document
 * @returns {Promise<string>} Extracted markdown content
 */
export async function readDocument(filePath) {
  const ext = filePath.toLowerCase().slice(filePath.lastIndexOf("."));

  if (ext === ".docx") {
    return await readDocx(filePath);
  }

  if (ext === ".pdf") {
    return await readPdf(filePath);
  }

  throw new Error(
    `Unsupported file format: ${ext}. Only .docx and .pdf are supported.`,
  );
}
