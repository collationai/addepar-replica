# PostgreSQL Database Setup Guide

This guide will help you connect the Addepar replica UI to your PostgreSQL database.

## Prerequisites

- PostgreSQL database (local or remote)
- Database credentials (host, port, database name, username, password)

## Setup Steps

### 1. Configure Database Credentials

Edit the `.env.local` file in the project root with your PostgreSQL credentials:

```env
DB_HOST=your-database-host.com
DB_PORT=5432
DB_NAME=your-database-name
DB_USER=your-database-user
DB_PASSWORD=your-database-password
DB_SSL=true
```

**For local PostgreSQL:**
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=addepar_demo
DB_USER=postgres
DB_PASSWORD=your-password
DB_SSL=false
```

**For hosted PostgreSQL (e.g., AWS RDS, Heroku, Neon):**
```env
DB_HOST=your-instance.region.rds.amazonaws.com
DB_PORT=5432
DB_NAME=your-database
DB_USER=your-user
DB_PASSWORD=your-password
DB_SSL=true
```

### 2. Initialize the Database Schema

Run the setup script to create tables and insert sample data:

```bash
npm run setup-db
```

This will:
- Create the necessary database tables
- Insert sample data for the 'buyout' scenario
- Verify the connection

### 3. Restart the Development Server

After configuring the database, restart the dev server:

```bash
npm run dev
```

The app will automatically connect to your database and display a green status banner if successful.

## Database Schema

The application uses the following tables:

### `chart_data`
Stores year-by-year projection data for chart visualization
- `scenario` (VARCHAR) - Scenario name
- `year_number` (INTEGER) - Year number (1-15)
- `year_label` (VARCHAR) - Display label (e.g., "Year 1")
- `capital_call` (NUMERIC) - Capital call value
- `distribution` (NUMERIC) - Distribution value
- `net_value` (NUMERIC) - Net value

### `capital_calls`
Stores capital call percentages by year
- `scenario` (VARCHAR) - Scenario name
- `year_number` (INTEGER) - Year number
- `year_label` (VARCHAR) - Display label (e.g., "Y1")
- `percentage` (NUMERIC) - Capital call percentage

### `distributions`
Stores distribution percentages by year
- `scenario` (VARCHAR) - Scenario name
- `year_number` (INTEGER) - Year number
- `year_label` (VARCHAR) - Display label (e.g., "Y1")
- `percentage` (NUMERIC) - Distribution percentage

### `scenario_metadata`
Stores configuration and metadata for each scenario
- `scenario` (VARCHAR) - Scenario name (unique)
- `cash_flow_behavior` (VARCHAR) - e.g., "Dynamic"
- `asset_class` (VARCHAR) - e.g., "Private Equity"
- `size`, `vintage_year`, `region`, `percentile`, `strategy` (VARCHAR)
- `expected_moic` (NUMERIC) - Expected MOIC value
- `expected_irr` (NUMERIC) - Expected IRR percentage
- `sample_size` (INTEGER) - Sample size for calculations

## Manual Database Setup

If you prefer to set up the database manually, you can run the SQL script directly:

```bash
psql -h your-host -U your-user -d your-database -f database/schema.sql
```

## API Endpoints

The application provides the following API endpoints:

### Test Connection
```
GET /api/db-test
```
Tests the database connection and returns status.

### Fetch Projections
```
GET /api/projections?scenario=buyout
```
Fetches projection data for a specific scenario.

### List Tables
```
GET /api/query
```
Lists all tables in the database.

### Execute Custom Query
```
POST /api/query
Content-Type: application/json

{
  "sql": "SELECT * FROM scenario_metadata",
  "params": []
}
```

## Troubleshooting

### Connection Timeout
- Check that your database is running and accessible
- Verify firewall rules allow connections from your IP
- For cloud databases, check security group settings

### SSL Certificate Errors
- Set `DB_SSL=false` for local databases
- For production databases with SSL, set `DB_SSL=true`

### Authentication Errors
- Verify your username and password are correct
- Check that the user has necessary permissions
- Ensure the database exists

### Missing Tables
- Run `npm run setup-db` to create the schema
- Or manually run `database/schema.sql`

## Demo Without Database

The application will automatically fall back to demo data if the database connection fails. You'll see a yellow banner indicating "Using demo data - Database not connected".

## Inserting Custom Data

To insert your own data, you can use the provided API endpoints or connect directly to the database:

```sql
-- Insert a new scenario
INSERT INTO scenario_metadata (scenario, cash_flow_behavior, asset_class, strategy, expected_moic, expected_irr, sample_size)
VALUES ('my-scenario', 'Dynamic', 'Venture Capital', 'Growth', 2.5, 18.5, 500);

-- Insert chart data for the scenario
INSERT INTO chart_data (scenario, year_number, year_label, capital_call, distribution, net_value)
VALUES ('my-scenario', 1, 'Year 1', -20, 0, -20);
-- ... repeat for years 2-15
```

## Security Notes

- Never commit `.env.local` to version control
- Use read-only database users for production deployments
- Enable SSL for remote database connections
- Implement proper authentication in production
