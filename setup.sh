#!/bin/bash

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🎨 Full Stack Image Editor - Setup${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js is not installed. Please install Node.js first.${NC}"
    exit 1
fi

echo -e "${GREEN}✓${NC} Node.js found: $(node --version)"

# Backend setup
echo ""
echo -e "${BLUE}Setting up Backend...${NC}"

cd backend

if [ ! -f .env ]; then
    echo "Creating .env file from template..."
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please update backend/.env with your ImageKit credentials${NC}"
fi

echo "Installing backend dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓${NC} Backend setup complete"
else
    echo -e "${YELLOW}⚠️  Some packages may not have installed correctly${NC}"
fi

# Frontend setup
echo ""
echo -e "${BLUE}Setting up Frontend...${NC}"

cd ../frontend

if [ ! -f .env ]; then
    echo "Creating .env file from template..."
    cp .env.example .env
fi

echo "Installing frontend dependencies..."
npm install --legacy-peer-deps

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓${NC} Frontend setup complete"
else
    echo -e "${YELLOW}⚠️  Some packages may not have installed correctly${NC}"
fi

# Summary
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${GREEN}✓ Setup Complete!${NC}"
echo ""
echo -e "${BLUE}Next Steps:${NC}"
echo "1. Update backend/.env with your ImageKit credentials"
echo "2. Run the backend:    cd backend && npm run dev"
echo "3. Run the frontend:   cd frontend && npm run dev"
echo "4. Open http://localhost:5173 in your browser"
echo ""
echo -e "${BLUE}For more details, see SETUP.md${NC}"
