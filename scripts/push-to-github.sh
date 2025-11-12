#!/bin/bash

# Push to GitHub Script
# This script automates pushing your code to GitHub

set -e  # Exit on error

echo "🚀 GitHub Push Script"
echo "===================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if gh is installed
if ! command -v gh &> /dev/null; then
    echo -e "${RED}❌ GitHub CLI (gh) is not installed${NC}"
    echo "Installing GitHub CLI..."
    brew install gh
fi

# Check authentication
echo -e "${BLUE}Checking GitHub authentication...${NC}"
if ! gh auth status &> /dev/null; then
    echo -e "${YELLOW}⚠️  Not authenticated with GitHub${NC}"
    echo "Please log in to GitHub:"
    echo ""
    gh auth login
    echo ""
fi

# Check if authenticated now
if ! gh auth status &> /dev/null; then
    echo -e "${RED}❌ GitHub authentication failed${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Authenticated with GitHub${NC}"
echo ""

# Get repository name
REPO_NAME="addepar-replica"
echo -e "${BLUE}Repository name: ${REPO_NAME}${NC}"

# Ask for repository visibility
echo ""
echo "Would you like this repository to be:"
echo "  1) Public (anyone can see)"
echo "  2) Private (only you can see)"
read -p "Enter choice (1 or 2) [default: 1]: " visibility_choice
visibility_choice=${visibility_choice:-1}

if [ "$visibility_choice" = "2" ]; then
    VISIBILITY="--private"
    echo -e "${BLUE}Creating private repository...${NC}"
else
    VISIBILITY="--public"
    echo -e "${BLUE}Creating public repository...${NC}"
fi

# Check if repository already exists
echo ""
echo -e "${BLUE}Checking if repository exists...${NC}"
if gh repo view $REPO_NAME &> /dev/null; then
    echo -e "${GREEN}✅ Repository already exists${NC}"

    # Just push to existing repo
    echo ""
    echo -e "${BLUE}Pushing to existing repository...${NC}"
    git push origin main

else
    echo -e "${YELLOW}Repository doesn't exist, creating...${NC}"

    # Create repository and push
    echo ""
    echo -e "${BLUE}Creating repository and pushing code...${NC}"
    gh repo create $REPO_NAME $VISIBILITY --source=. --remote=origin --push
fi

echo ""
echo -e "${GREEN}✅ Code successfully pushed to GitHub!${NC}"
echo ""

# Get repository URL
REPO_URL=$(gh repo view --json url -q .url)
echo -e "${GREEN}Repository URL: ${REPO_URL}${NC}"
echo ""

# Ask to open in browser
read -p "Open repository in browser? (y/n) [default: y]: " open_browser
open_browser=${open_browser:-y}

if [ "$open_browser" = "y" ] || [ "$open_browser" = "Y" ]; then
    echo -e "${BLUE}Opening repository in browser...${NC}"
    gh repo view --web
fi

echo ""
echo -e "${GREEN}🎉 All done! Your code is now on GitHub!${NC}"
echo ""
echo "Next steps:"
echo "  • Share the repository: $REPO_URL"
echo "  • Deploy to Vercel: vercel --prod"
echo "  • View commits: git log --oneline"
echo ""
