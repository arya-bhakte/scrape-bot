ScrapeFlow transforms web scraping from complex coding tasks into visual workflows. Build sophisticated scrapers using a drag-and-drop interface, powered by AI for intelligent element detection and automated scheduling for hands-free operation.
<img width="1918" height="892" alt="image" src="https://github.com/user-attachments/assets/0457244e-d6f2-466e-b1d3-1b22195300e3" />
<img width="1917" height="896" alt="image" src="https://github.com/user-attachments/assets/fa9dc887-5033-41e3-af5f-a5afceabce0f" />

Key Features:

Visual Workflow Builder - Drag-and-drop interface for creating scraping workflows
AI-Powered Element Detection - Intelligent identification of form elements and interactive components
Secure Credential Management - Encrypted storage for API keys and sensitive data
Automated Scheduling - Cron-based workflow execution with flexible timing
Real-time Monitoring - Live execution tracking with detailed logs and metrics
Workflow Versioning - Publish/unpublish system for controlled deployments
Browser Automation - Headless Chromium integration for complex interactions

Tech Stack

Frontend :-
Next.js 14 - React framework with App Router
TypeScript - Type-safe development
Tailwind CSS - Utility-first styling
Shadcn/UI - Modern component library
React Flow - Visual workflow canvas
TanStack Query - Server state management

Backend :-
Prisma ORM - Type-safe database operations
SQLite - Development database
Clerk.js - Authentication & user management
Puppeteer - Browser automation
Cheerio - Server-side HTML parsing

Infrastructure :-
Zod - Schema validation
OpenAI API - AI-powered features

How It Works
1. Create Workflows
Design your scraping logic using the visual editor:

Drag tasks from the task library
Connect nodes to define data flow
Configure inputs and parameters
Validate workflow integrity

2. Secure Configuration
Store sensitive data safely:

Encrypted credential storage
API key management
Secure environment handling

3. Execute & Monitor
Run workflows with full visibility:

Real-time execution tracking
Detailed phase-by-phase logs
Credit consumption monitoring
Error handling and recovery

4. Automate & Scale
Schedule workflows for automation:

Cron-based scheduling
Parallel execution support
Credit-based billing model

Quick Start :- Prerequisites

Node.js 18+ and npm
Git

Installation -
Clone the repository
bashgit clone https://github.com/arya-bhakte/scrape-bot.git
cd scrape-bot

Install dependencies -
bashnpm install

Set up environment variables
bashcp .env.example .env.local
Configure the following variables:
env# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Application
NEXT_PUBLIC_APP_URL=http://localhost:3000
API_SECRET=your_api_secret
ENCRYPTION_KEY=your_encryption_key


# User Setup
NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL=/setup

Set up the database
bashnpx prisma generate
npx prisma db push


Start the development server
bashnpm run dev


Visit http://localhost:3000 to access the application.


Cron Jobs - Automated scheduling

