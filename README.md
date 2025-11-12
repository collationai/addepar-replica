# Addepar Projections Replica

A fully functional replica of the Addepar Navigator projections interface, built with Next.js, TypeScript, and PostgreSQL. This project demonstrates the power of AI-assisted development (vibe-coding) with Claude Code.

![Demo](https://img.shields.io/badge/Status-Demo-blue)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Enabled-green)

## Features

### UI Components
- **Top Navigation** - Addepar-style header with user menu
- **Sub Navigation** - Scenarios, Assumptions, Strategic Targets, Pacing tabs
- **Left Sidebar** - Scenario selection and search functionality
- **Interactive Forms** - Dropdown selectors for all projection parameters
- **Data Visualization** - Combined bar and line charts using Recharts
- **Data Tables** - Capital call and distribution percentage tables

### Backend Integration
- **PostgreSQL Database** - Full database connectivity
- **API Routes** - RESTful endpoints for data operations
- **Dynamic Data Loading** - Real-time data fetching from database
- **Fallback Mode** - Demo data when database is unavailable
- **Status Indicators** - Visual feedback for connection state

### Database Features
- **Structured Schema** - 4 tables for organized data storage
- **Sample Data** - Pre-populated buyout scenario
- **Setup Script** - One-command database initialization
- **Connection Pooling** - Efficient database connections

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **Database**: PostgreSQL with `pg` driver
- **Icons**: Lucide React
- **Dev Tools**: tsx, ESLint

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Database (Optional)

Edit `.env.local` with your PostgreSQL credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=addepar_demo
DB_USER=your-username
DB_PASSWORD=your-password
DB_SSL=false
```

### 3. Initialize Database (Optional)

```bash
npm run setup-db
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Setup

The application can run with or without a database:

- **With Database**: Shows green banner "Connected to PostgreSQL database"
- **Without Database**: Shows yellow banner "Using demo data"

For full database setup instructions, see [DATABASE_SETUP.md](./DATABASE_SETUP.md)

## GitHub Integration

### Push to GitHub

This project includes an automated GitHub push script:

```bash
# First time: Authenticate with GitHub
gh auth login

# Push to GitHub (creates repo if needed)
npm run push-to-github
```

For detailed GitHub setup, see [GITHUB_SETUP.md](./GITHUB_SETUP.md)

## Project Structure

```
addepar-replica/
├── app/
│   ├── page.tsx              # Main UI component
│   └── api/
│       ├── db-test/          # Database connection test
│       ├── projections/      # Fetch projection data
│       └── query/            # Execute custom queries
├── lib/
│   └── db.ts                 # Database connection utility
├── database/
│   └── schema.sql            # Database schema and sample data
├── scripts/
│   ├── setup-db.ts           # Database setup script
│   └── push-to-github.sh     # GitHub push automation
├── DATABASE_SETUP.md         # Database documentation
├── GITHUB_SETUP.md           # GitHub documentation
└── README.md                 # This file
```

## API Endpoints

### Test Database Connection
```bash
curl http://localhost:3000/api/db-test
```

### Fetch Projections
```bash
curl http://localhost:3000/api/projections?scenario=buyout
```

### List Tables
```bash
curl http://localhost:3000/api/query
```

### Execute Custom Query
```bash
curl -X POST http://localhost:3000/api/query \
  -H "Content-Type: application/json" \
  -d '{"sql":"SELECT * FROM scenario_metadata"}'
```

## Database Schema

- **chart_data** - Year-by-year projection data for charts
- **capital_calls** - Capital call percentages by year
- **distributions** - Distribution percentages by year
- **scenario_metadata** - Scenario configuration and metrics

See [database/schema.sql](./database/schema.sql) for full schema.

## Environment Variables

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=addepar_demo
DB_USER=postgres
DB_PASSWORD=your-password
DB_SSL=false
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run setup-db` - Initialize database schema
- `npm run push-to-github` - Push code to GitHub

## Demo Workflow

Perfect for showing AI-assisted development:

1. **Show the UI** - Full Addepar interface replica
2. **Connect Database** - Live PostgreSQL integration
3. **Push to GitHub** - One-command deployment

```bash
# Demo commands
npm run dev              # Show the UI
npm run setup-db         # Show database setup
npm run push-to-github   # Push to GitHub
```

## Development

This project was built using AI-assisted development (vibe-coding) with Claude Code, demonstrating:

- Rapid UI prototyping from screenshots
- Full-stack development with database integration
- Production-ready code structure
- Comprehensive documentation
- GitHub integration workflow

## Contributing

This is a demo project showcasing AI-assisted development. Feel free to fork and modify for your own use.

## License

MIT

## Acknowledgments

- Built with [Claude Code](https://claude.com/claude-code)
- UI inspired by Addepar Navigator
- Charts powered by Recharts

---

**Built with vibe-coding** 🤖 | **Powered by Claude Code** | **Ready for demo** 🚀
