# Liquid POS Website

A modern, responsive website for Liquid POS system built with Next.js, React, and Tailwind CSS.

## Features

- Multi-step survey for customer onboarding
- Products page showcasing all POS products
- Solutions page with industry-specific offerings
- About Us page with company information
- Responsive navigation with dropdown menus
- Modern UI with glass morphism effects

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite (better-sqlite3)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Deployment

### GitHub Setup

1. Create a new repository on GitHub
2. Add the remote:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```
3. Push to GitHub:
   ```bash
   git branch -M main
   git push -u origin main
   ```

### Vercel Deployment

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect Next.js and configure the project
5. Click "Deploy"

**Note**: If you're using SQLite (better-sqlite3), you may need to switch to a cloud database solution like Vercel Postgres for production, as SQLite is file-based and not suitable for serverless environments.

## Project Structure

```
├── src/
│   ├── app/              # Next.js app router pages
│   │   ├── about/        # About Us page
│   │   ├── products/     # Products page
│   │   ├── solutions/    # Solutions page
│   │   └── api/         # API routes
│   ├── components/       # React components
│   └── lib/             # Utility functions
├── public/              # Static assets
└── data/               # Database files (local only)
```

## License

Private - All rights reserved

