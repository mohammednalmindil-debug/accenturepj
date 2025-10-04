#!/bin/bash

# GCP App Engine Deployment Script
# This script automates the deployment process for the Catalyst + FinCoach app

set -e  # Exit on error

echo "======================================"
echo "  Catalyst App - GCP Deployment"
echo "======================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if gcloud is installed
if ! command -v gcloud &> /dev/null; then
    echo -e "${RED}Error: gcloud CLI is not installed${NC}"
    echo "Please install it from: https://cloud.google.com/sdk/docs/install"
    exit 1
fi

# Check if logged in
if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" &> /dev/null; then
    echo -e "${YELLOW}You need to authenticate with Google Cloud${NC}"
    echo "Running: gcloud auth login"
    gcloud auth login
fi

# Get current project
PROJECT_ID=$(gcloud config get-value project 2>/dev/null)

if [ -z "$PROJECT_ID" ]; then
    echo -e "${YELLOW}No project set. Please enter your GCP project ID:${NC}"
    read -r PROJECT_ID
    gcloud config set project "$PROJECT_ID"
fi

echo -e "${GREEN}Using project: $PROJECT_ID${NC}"
echo ""

# Confirm deployment
echo -e "${YELLOW}This will deploy the app to: https://$PROJECT_ID.uc.r.appspot.com${NC}"
read -p "Continue with deployment? (y/n) " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Deployment cancelled"
    exit 0
fi

# Step 1: Build FinCoach
echo ""
echo "Step 1/4: Building FinCoach web app..."
echo "======================================"
cd fincoach-Accenture-master

if [ ! -d "node_modules" ]; then
    echo "Installing FinCoach dependencies..."
    npm install
fi

echo "Exporting FinCoach for web..."
npx expo export -p web

if [ ! -d "dist" ]; then
    echo -e "${RED}Error: FinCoach build failed - dist directory not found${NC}"
    exit 1
fi

cd ..
echo -e "${GREEN}✓ FinCoach build complete${NC}"

# Step 2: Copy FinCoach to public
echo ""
echo "Step 2/4: Copying FinCoach to public directory..."
echo "======================================"
rm -rf public/fincoach-Accenture-master
cp -r fincoach-Accenture-master/dist public/fincoach-Accenture-master
echo -e "${GREEN}✓ FinCoach copied to public/${NC}"

# Step 3: Install dependencies
echo ""
echo "Step 3/4: Installing Catalyst dependencies..."
echo "======================================"
if [ ! -d "node_modules" ]; then
    npm install
fi
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Step 4: Build Next.js app
echo ""
echo "Step 4/4: Building Next.js application..."
echo "======================================"
npm run build
echo -e "${GREEN}✓ Next.js build complete${NC}"

# Deploy to App Engine
echo ""
echo "Deploying to App Engine..."
echo "======================================"
gcloud app deploy --quiet

echo ""
echo -e "${GREEN}======================================"
echo "  Deployment Complete!"
echo "======================================${NC}"
echo ""
echo "Your app is now available at:"
echo -e "${GREEN}https://$PROJECT_ID.uc.r.appspot.com${NC}"
echo ""
echo "To view logs:"
echo "gcloud app logs tail -s default"
echo ""
echo "To open in browser:"
echo "gcloud app browse"
echo ""


