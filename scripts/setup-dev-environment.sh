#!/bin/bash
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
#
# Developer Environment Setup Script
#
# Usage: ./scripts/setup-dev-environment.sh
#
# This script guides you through setting up your local development environment:
# - SCM CLI tools (gh, bitbucket, az)
# - Git hooks and pre-commit framework
# - Repo-specific dependencies (Node.js, Python, Go, etc.)
# - Validation and troubleshooting
#
# It's interactive — it will prompt before installing packages.
#
# ── PLATFORM NOTES ──────────────────────────────────────────────────────────
#
# This script is written for macOS and Linux (bash). On Windows, it can be
# run via Git Bash, WSL, or Cygwin. A native PowerShell/.bat version is not
# provided — contribute one if your team needs it.
#
# Package install prompts assume Homebrew (macOS). Adapt the install commands
# for your platform's package manager (apt, dnf, choco, winget, etc.).
#
# ── CUSTOMIZATION GUIDANCE ──────────────────────────────────────────────────
#
# This script is intended as a starting point, not a canonical standard.
# Each team and project should customize it to match their toolchain:
#
#   - Remove sections for languages/runtimes your project doesn't use
#   - Add project-specific setup steps (database init, env file creation, etc.)
#   - Adjust package manager commands for your team's OS mix
#   - Add or remove SCM provider checks to match your hosting
#
# After customization, update the usage instructions above to reflect
# your project's specific setup flow.
#
################################################################################
# @aire-upstream-base: 951f30cf7310077a8e0532a84f68b9d98ff2701f

set -e

# @aire-sync-safe:begin(helpers)
# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Helper functions
print_header() {
  echo ""
  echo -e "${BLUE}=== $1 ===${NC}"
  echo ""
}

print_step() {
  echo -e "${YELLOW}→${NC} $1"
}

print_success() {
  echo -e "${GREEN}✓${NC} $1"
}

print_error() {
  echo -e "${RED}✗${NC} $1"
}

print_warning() {
  echo -e "${YELLOW}⚠${NC}  $1"
}

pause() {
  echo ""
  read -p "Press Enter to continue..."
}
# @aire-sync-safe:end(helpers)

# @aire-sync-safe:begin(scm-detection)
# Detect SCM provider
detect_scm_provider() {
  print_header "Detecting SCM Provider"

  if [ -f "context-project/scm-provider.md" ]; then
    PROVIDER=$(grep "^- \*\*Provider:\*\*" context-project/scm-provider.md | head -1 | sed 's/.*\*\*Provider:\*\*[[:space:]]*//; s/[[:space:]]*$//' | tr '[:upper:]' '[:lower:]')
    if [ -z "$PROVIDER" ]; then
      PROVIDER="github"
      print_warning "Could not parse provider from scm-provider.md. Defaulting to: GitHub"
    else
      print_success "Found SCM provider: $PROVIDER"
    fi
  else
    PROVIDER="github"
    print_warning "No context-project/scm-provider.md found. Defaulting to: GitHub"
    print_step "Tip: Copy context-project/scm-provider.TEMPLATE.md to scm-provider.md to configure"
  fi
}

# Check SCM CLI tool installation
check_scm_cli() {
  print_header "Checking SCM CLI Tools"

  case "$PROVIDER" in
    github)
      if command -v gh &> /dev/null; then
        print_success "gh CLI is installed: $(gh --version)"
        check_gh_auth
      else
        print_error "gh CLI not found"
        print_step "Install: https://cli.github.com/"
        print_step "macOS: brew install gh"
        print_step "Linux: https://github.com/cli/cli/blob/trunk/docs/install_linux.md"
        print_step "Windows: https://github.com/cli/cli#windows"
        echo ""
        read -p "Try to install with brew? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
          if command -v brew &> /dev/null; then
            brew install gh
            if command -v gh &> /dev/null; then
              print_success "gh CLI installed successfully"
              check_gh_auth
            else
              print_error "Installation completed but gh is still not on PATH. Restart your terminal and re-run."
            fi
          else
            print_error "brew not found. Please install manually."
          fi
        fi
      fi
      ;;
    bitbucket)
      print_step "BitBucket API access will be used (no official CLI)"
      print_step "Auth setup: https://bitbucket.org/account/settings/app-passwords/new"
      print_step "Scopes: repos, pullrequest:write, webhook"
      ;;
    azure|ado)
      if command -v az &> /dev/null; then
        print_success "Azure CLI is installed: $(az --version | head -1)"
        check_az_auth
      else
        print_error "Azure CLI not found"
        print_step "Install: https://learn.microsoft.com/en-us/cli/azure/install-azure-cli"
        echo ""
        read -p "Try to install with brew? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
          if command -v brew &> /dev/null; then
            brew install azure-cli
            if command -v az &> /dev/null; then
              print_success "Azure CLI installed successfully"
              check_az_auth
            else
              print_error "Installation completed but az is still not on PATH. Restart your terminal and re-run."
            fi
          else
            print_error "brew not found. Please install manually."
          fi
        fi
      fi
      ;;
  esac
}

check_gh_auth() {
  if gh auth status &> /dev/null; then
    print_success "gh is authenticated"
  else
    print_warning "gh is not authenticated"
    read -p "Authenticate now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
      gh auth login
    fi
  fi
}

check_az_auth() {
  if az account show &> /dev/null; then
    print_success "Azure CLI is authenticated"
  else
    print_warning "Azure CLI is not authenticated"
    read -p "Authenticate now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
      az login
    fi
  fi
}
# @aire-sync-safe:end(scm-detection)

# @aire-sync-safe:begin(git-hooks)
# Git hooks setup
setup_git_hooks() {
  print_header "Setting Up Git Hooks"

  if [ ! -d ".githooks" ]; then
    print_error ".githooks directory not found"
    return 1
  fi

  print_step "Configuring git to use .githooks/"
  git config core.hooksPath .githooks
  print_success "Git hooks path set"

  # Make hooks executable
  chmod +x .githooks/* 2>/dev/null || true
  print_success "Git hooks are executable"

  # Check for downstream hooks
  if [ -f ".githooks/pre-commit-downstream" ]; then
    print_success "Downstream hooks found (.githooks/pre-commit-downstream)"
  else
    print_warning "No downstream hooks yet (optional)"
  fi
}
# @aire-sync-safe:end(git-hooks)

# @aire-sync-safe:begin(precommit)
# Pre-commit framework setup
setup_precommit() {
  print_header "Setting Up Pre-commit Framework"

  if [ ! -f ".pre-commit-config.yaml" ]; then
    print_warning "No .pre-commit-config.yaml found. Skipping pre-commit framework setup."
    return 0
  fi

  if ! command -v pre-commit &> /dev/null; then
    print_warning "pre-commit not installed"
    read -p "Install pre-commit framework? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
      if command -v pip3 &> /dev/null; then
        print_step "Installing pre-commit via pip..."
        pip3 install "pre-commit>=3,<5"
        print_success "pre-commit framework installed"
      elif command -v pip &> /dev/null; then
        print_step "Installing pre-commit via pip..."
        pip install pre-commit
        print_success "pre-commit framework installed"
      else
        print_error "pip not found. Install Python first (https://www.python.org/downloads/)"
        return 1
      fi
    else
      print_warning "Skipping pre-commit framework setup"
      return 0
    fi
  else
    print_success "pre-commit is installed: $(pre-commit --version)"
  fi

  print_step "Installing pre-commit hooks"
  pre-commit install
  print_success "Pre-commit hooks installed"

  print_step "Testing hooks on all files (this may take a moment)..."
  if pre-commit run --all-files; then
    print_success "All pre-commit hooks passed!"
  else
    print_warning "Some hooks failed or had issues. Review output above."
    read -p "Continue anyway? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
      return 1
    fi
  fi
}
# @aire-sync-safe:end(precommit)

# @aire-customize:begin(repo-tooling)
# Detect and setup repo-specific tooling
setup_repo_tooling() {
  print_header "Setting Up Repo-Specific Tooling"

  # Node.js / npm
  if [ -f "package.json" ]; then
    print_step "Detected Node.js project (package.json)"
    if ! command -v node &> /dev/null; then
      print_error "Node.js not installed"
      print_step "Install: https://nodejs.org/ or brew install node@24"
      read -p "Try to install with brew? (y/n) " -n 1 -r
      echo
      if [[ $REPLY =~ ^[Yy]$ ]] && command -v brew &> /dev/null; then
        brew install node@24
      else
        return 1
      fi
    fi
    print_success "Node.js is installed: $(node --version)"

    read -p "Install npm dependencies now? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
      print_step "Installing npm dependencies (npm ci)..."
      npm ci
      print_success "Dependencies installed"
    else
      print_warning "Skipping npm install. Run 'npm ci' manually when ready."
    fi

    if command -v npm &> /dev/null && [ -f "package.json" ]; then
      if grep -q '"lint"' package.json; then
        print_step "Testing linter..."
        if npm run lint; then
          print_success "Linter passed"
        else
          print_warning "Linter has issues (review output above)"
        fi
      fi

      if grep -q '"test"' package.json; then
        print_step "Testing test runner..."
        if npm test; then
          print_success "Tests passed"
        else
          print_warning "Tests have issues (review output above)"
        fi
      fi
    fi
  fi

  # Python
  if [ -f "requirements.txt" ] || [ -f "pyproject.toml" ] || [ -f "Pipfile" ]; then
    print_step "Detected Python project"
    if ! command -v python3 &> /dev/null; then
      print_error "Python not installed"
      print_step "Install: brew install python@3.11"
      read -p "Try to install with brew? (y/n) " -n 1 -r
      echo
      if [[ $REPLY =~ ^[Yy]$ ]] && command -v brew &> /dev/null; then
        brew install python@3.11
      else
        return 1
      fi
    fi
    print_success "Python is installed: $(python3 --version)"

    if [ -f "requirements.txt" ]; then
      print_step "Installing Python dependencies (pip install -r requirements.txt)..."
      pip3 install -r requirements.txt
    elif [ -f "Pipfile" ]; then
      print_step "Installing Python dependencies (pipenv install)..."
      pipenv install
    elif [ -f "pyproject.toml" ]; then
      print_step "Installing Python dependencies (pip install -e .)..."
      pip3 install -e .
    fi
    print_success "Dependencies installed"
  fi

  # Go
  if [ -f "go.mod" ]; then
    print_step "Detected Go project (go.mod)"
    if ! command -v go &> /dev/null; then
      print_error "Go not installed"
      print_step "Install: brew install go"
      read -p "Try to install with brew? (y/n) " -n 1 -r
      echo
      if [[ $REPLY =~ ^[Yy]$ ]] && command -v brew &> /dev/null; then
        brew install go
      else
        return 1
      fi
    fi
    print_success "Go is installed: $(go version)"

    print_step "Downloading Go modules..."
    go mod download
    go mod tidy
    print_success "Go modules ready"
  fi
}
# @aire-customize:end(repo-tooling)

# @aire-sync-safe:begin(validation)
# Validation checklist
validate_setup() {
  print_header "Validation Checklist"

  local passed=0
  local total=0

  # Check 1: SCM CLI
  total=$((total + 1))
  case "$PROVIDER" in
    github)
      if command -v gh &> /dev/null && gh auth status &> /dev/null; then
        print_success "SCM CLI (gh) installed and authenticated"
        passed=$((passed + 1))
      else
        print_error "SCM CLI (gh) not fully set up"
      fi
      ;;
    bitbucket)
      if command -v curl &> /dev/null; then
        print_success "BitBucket API access available (curl installed)"
        passed=$((passed + 1))
      else
        print_error "BitBucket API access not available"
      fi
      ;;
    azure)
      if command -v az &> /dev/null && az account show &> /dev/null; then
        print_success "Azure CLI (az) installed and authenticated"
        passed=$((passed + 1))
      else
        print_error "Azure CLI (az) not fully set up"
      fi
      ;;
  esac

  # Check 2: Git hooks
  total=$((total + 1))
  if git config core.hooksPath | grep -q "\.githooks"; then
    print_success "Git hooks configured (core.hooksPath = .githooks)"
    passed=$((passed + 1))
  else
    print_error "Git hooks not configured"
  fi

  # Check 3: Pre-commit
  total=$((total + 1))
  if [ -f ".pre-commit-config.yaml" ]; then
    if command -v pre-commit &> /dev/null; then
      print_success "Pre-commit framework installed"
      passed=$((passed + 1))
    else
      print_error "Pre-commit not fully set up (install with: pip install pre-commit)"
    fi
  else
    print_success "No pre-commit config needed"
    passed=$((passed + 1))
  fi

  # Check 4: Repo tooling
  total=$((total + 1))
  if [ -f "package.json" ] && [ -d "node_modules" ]; then
    print_success "Node.js dependencies installed"
    passed=$((passed + 1))
  elif [ -f "requirements.txt" ] && python3 -c "import sys; print('ok')" &> /dev/null; then
    print_success "Python dependencies configured"
    passed=$((passed + 1))
  elif [ -f "go.mod" ]; then
    print_success "Go modules configured"
    passed=$((passed + 1))
  elif [ ! -f "package.json" ] && [ ! -f "requirements.txt" ] && [ ! -f "go.mod" ]; then
    print_success "No repo dependencies needed"
    passed=$((passed + 1))
  else
    print_warning "Repo tooling may not be fully configured"
  fi

  echo ""
  echo -e "${BLUE}Results: ${GREEN}$passed/$total${NC} checks passed${NC}"

  if [ "$passed" -eq "$total" ]; then
    print_success "Setup complete! You're ready to start developing."
    return 0
  else
    print_warning "Some setup items are incomplete. Review the output above."
    return 1
  fi
}
# @aire-sync-safe:end(validation)

# @aire-sync-safe:begin(main-flow)
# Next steps
print_next_steps() {
  echo ""
  print_header "Next Steps"
  echo "1. Read CONTRIBUTING.md for workflow guidelines"
  echo "2. Check .ai/rules/git-workflow.md for branching strategy"
  echo "3. For code reviews, see .ai/rules/change-review.md"
  echo "4. For custom CI/CD, see .ai/guides/ci-cd-extensibility.md"
  echo ""
  echo "Questions? Check:"
  echo "  - GETTING-STARTED.md — Project overview"
  echo "  - CONTRIBUTING.md — Development workflow"
  echo "  - methodology/prompt-cookbook.md — Common prompts"
  echo ""
  echo "Happy coding! 🚀"
  echo ""
}

# Main flow
main() {
  clear
  echo -e "${BLUE}"
  echo "╔════════════════════════════════════════════╗"
  echo "║   Developer Environment Setup              ║"
  echo "╚════════════════════════════════════════════╝"
  echo -e "${NC}"

  detect_scm_provider
  check_scm_cli
  setup_git_hooks
  setup_precommit
  setup_repo_tooling

  if validate_setup; then
    print_next_steps
    exit 0
  else
    echo ""
    print_warning "Setup has incomplete items. Please review and fix manually if needed."
    echo ""
    exit 1
  fi
}

# Run main
main "$@"
# @aire-sync-safe:end(main-flow)
