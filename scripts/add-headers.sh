#!/usr/bin/env bash
################################################################################
# PROPERTY OF 3PILLAR GLOBAL, INC. - CONFIDENTIAL & PROPRIETARY
#
# Component: 3Pillar AIRE Build Methodology
# Copyright (c) 2026 3Pillar Global, Inc. All Rights Reserved.
#
# This file contains 3Pillar Pre-Existing Materials.
#
# USE RESTRICTIONS:
# Unauthorized use, reproduction, or distribution is strictly prohibited.
################################################################################
# @aire-upstream-base: 951f30cf7310077a8e0532a84f68b9d98ff2701f

#
# add-headers.sh - Automate adding legal headers to files
#
# This script helps add appropriate legal headers (Background IP or Work Product)
# to files in an AIRE Build project repository.
#
# USAGE:
#   ./scripts/add-headers.sh --type <background-ip|work-product> --pattern "**/*.md"
#   ./scripts/add-headers.sh --help
#
# NOTE: This is a shell stub. The full cross-platform implementation is in
# add-headers.mjs (Node.js), which supports dry-run, verify, backup,
# placeholder replacement, and all file types. Prefer:
#
#   node scripts/add-headers.mjs --help
#
# This .sh version is retained as a shell-native fallback for environments
# where Node.js may not be available. Both versions exist because legal
# headers are critical — belt-and-suspenders reliability.
#
# TODO: This shell stub is not yet fully implemented. Future work:
#   - Interactive mode for non-technical users
#   - Full parity with add-headers.mjs features
#

set -euo pipefail

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
TEMPLATES_DIR="${REPO_ROOT}/templates/headers"

# Default values
HEADER_TYPE=""
FILE_PATTERN=""
DRY_RUN=false
CLIENT_NAME=""
DATE=$(date +%Y-%m-%d)

#
# Print usage information
#
usage() {
    cat <<EOF
Usage: $0 [OPTIONS]

Add legal headers to files in AIRE Build projects.

OPTIONS:
    --type <TYPE>           Header type: 'background-ip' or 'work-product' (required)
    --pattern <PATTERN>     File glob pattern (e.g., "**/*.md", "src/**/*.js") (required)
    --client <NAME>         Client legal name (required for work-product type)
    --date <DATE>           Copyright date (default: ${DATE})
    --dry-run               Preview changes without modifying files
    --help                  Show this help message

EXAMPLES:
    # Add Background IP headers to methodology docs
    $0 --type background-ip --pattern "methodology/*.md"

    # Add Work Product headers to client source code (dry run)
    $0 --type work-product --pattern "src/**/*.js" \\
       --client "Acme Corporation, Inc." --dry-run

    # Verify existing headers
    $0 --verify

NOTES:
    - This script creates backups before modifying files (.bak extension)
    - Use --dry-run first to preview changes
    - Headers are read from templates/headers/ directory
    - Run from repository root directory

TODO: Full implementation pending. This is a stub for future development.

EOF
    exit 0
}

#
# Parse command line arguments
#
parse_args() {
    while [[ $# -gt 0 ]]; do
        case $1 in
            --type)
                HEADER_TYPE="$2"
                shift 2
                ;;
            --pattern)
                FILE_PATTERN="$2"
                shift 2
                ;;
            --client)
                CLIENT_NAME="$2"
                shift 2
                ;;
            --date)
                DATE="$2"
                shift 2
                ;;
            --dry-run)
                DRY_RUN=true
                shift
                ;;
            --help|-h)
                usage
                ;;
            *)
                echo -e "${RED}Error: Unknown option: $1${NC}" >&2
                echo "Run '$0 --help' for usage information." >&2
                exit 1
                ;;
        esac
    done
}

#
# Validate arguments
#
validate_args() {
    if [[ -z "${HEADER_TYPE}" ]]; then
        echo -e "${RED}Error: --type is required${NC}" >&2
        echo "Run '$0 --help' for usage information." >&2
        exit 1
    fi

    if [[ "${HEADER_TYPE}" != "background-ip" && "${HEADER_TYPE}" != "work-product" ]]; then
        echo -e "${RED}Error: --type must be 'background-ip' or 'work-product'${NC}" >&2
        exit 1
    fi

    if [[ -z "${FILE_PATTERN}" ]]; then
        echo -e "${RED}Error: --pattern is required${NC}" >&2
        echo "Run '$0 --help' for usage information." >&2
        exit 1
    fi

    if [[ "${HEADER_TYPE}" == "work-product" && -z "${CLIENT_NAME}" ]]; then
        echo -e "${RED}Error: --client is required for work-product headers${NC}" >&2
        exit 1
    fi

    if [[ ! -d "${TEMPLATES_DIR}" ]]; then
        echo -e "${RED}Error: Templates directory not found: ${TEMPLATES_DIR}${NC}" >&2
        exit 1
    fi
}

#
# Main execution
#
main() {
    echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo -e "${YELLOW}  AIRE Build - Add Legal Headers (STUB)${NC}"
    echo -e "${YELLOW}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
    echo ""

    parse_args "$@"
    validate_args

    echo -e "${YELLOW}⚠️  TODO: This script is not yet fully implemented.${NC}"
    echo ""
    echo "Planned configuration:"
    echo "  - Header type: ${HEADER_TYPE}"
    echo "  - File pattern: ${FILE_PATTERN}"
    echo "  - Client name: ${CLIENT_NAME:-N/A}"
    echo "  - Date: ${DATE}"
    echo "  - Dry run: ${DRY_RUN}"
    echo ""
    echo -e "${GREEN}What this script will do when implemented:${NC}"
    echo "  1. Find files matching pattern: ${FILE_PATTERN}"
    echo "  2. Detect file type (.md, .js, .py, etc.)"
    echo "  3. Select appropriate header template"
    echo "  4. Replace placeholders ({{CLIENT_LEGAL_NAME}}, {{DATE}})"
    echo "  5. Add header to top of file (with backup)"
    echo "  6. Report success/errors"
    echo ""
    echo -e "${YELLOW}For now, please add headers manually using templates from:${NC}"
    echo "  ${TEMPLATES_DIR}/"
    echo ""
    echo "See templates/headers/README.md for detailed instructions."
    echo ""

    exit 0
}

# Run main function
main "$@"
