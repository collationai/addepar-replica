-- Database Schema for Addepar Projections Demo
-- This script creates the necessary tables for the demo

-- Drop tables if they exist (be careful in production!)
DROP TABLE IF EXISTS chart_data CASCADE;
DROP TABLE IF EXISTS capital_calls CASCADE;
DROP TABLE IF EXISTS distributions CASCADE;
DROP TABLE IF EXISTS scenario_metadata CASCADE;

-- Chart Data Table
-- Stores the year-by-year projection data for the chart visualization
CREATE TABLE chart_data (
    id SERIAL PRIMARY KEY,
    scenario VARCHAR(100) NOT NULL,
    year_number INTEGER NOT NULL,
    year_label VARCHAR(20) NOT NULL,
    capital_call NUMERIC(10, 2),
    distribution NUMERIC(10, 2),
    net_value NUMERIC(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(scenario, year_number)
);

-- Capital Calls Table
-- Stores capital call percentages by year
CREATE TABLE capital_calls (
    id SERIAL PRIMARY KEY,
    scenario VARCHAR(100) NOT NULL,
    year_number INTEGER NOT NULL,
    year_label VARCHAR(20) NOT NULL,
    percentage NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(scenario, year_number)
);

-- Distributions Table
-- Stores distribution percentages by year
CREATE TABLE distributions (
    id SERIAL PRIMARY KEY,
    scenario VARCHAR(100) NOT NULL,
    year_number INTEGER NOT NULL,
    year_label VARCHAR(20) NOT NULL,
    percentage NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(scenario, year_number)
);

-- Scenario Metadata Table
-- Stores configuration and metadata for each scenario
CREATE TABLE scenario_metadata (
    id SERIAL PRIMARY KEY,
    scenario VARCHAR(100) UNIQUE NOT NULL,
    cash_flow_behavior VARCHAR(50),
    asset_class VARCHAR(100),
    size VARCHAR(50),
    vintage_year VARCHAR(50),
    region VARCHAR(100),
    percentile VARCHAR(50),
    strategy VARCHAR(100),
    expected_moic NUMERIC(10, 2),
    expected_irr NUMERIC(10, 2),
    sample_size INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data for 'buyout' scenario
INSERT INTO scenario_metadata (scenario, cash_flow_behavior, asset_class, size, vintage_year, region, percentile, strategy, expected_moic, expected_irr, sample_size)
VALUES ('buyout', 'Dynamic', 'Private Equity', 'All', 'All', 'All', '50th Percentile', 'Buyout', 1.86, 11.66, 1150);

-- Insert sample chart data
INSERT INTO chart_data (scenario, year_number, year_label, capital_call, distribution, net_value) VALUES
('buyout', 1, 'Year 1', -15, 0, -15),
('buyout', 2, 'Year 2', -18, 0, -20),
('buyout', 3, 'Year 3', -12, 0, -25),
('buyout', 4, 'Year 4', -10, 0, -28),
('buyout', 5, 'Year 5', 0, 5, -25),
('buyout', 6, 'Year 6', 0, 10, -20),
('buyout', 7, 'Year 7', 0, 15, -10),
('buyout', 8, 'Year 8', 0, 18, 0),
('buyout', 9, 'Year 9', 0, 20, 15),
('buyout', 10, 'Year 10', 0, 22, 30),
('buyout', 11, 'Year 11', 0, 18, 42),
('buyout', 12, 'Year 12', 0, 15, 52),
('buyout', 13, 'Year 13', 0, 12, 60),
('buyout', 14, 'Year 14', 0, 5, 62),
('buyout', 15, 'Year 15', 0, 3, 63);

-- Insert sample capital call data
INSERT INTO capital_calls (scenario, year_number, year_label, percentage) VALUES
('buyout', 1, 'Y1', 15),
('buyout', 2, 'Y2', 18.9),
('buyout', 3, 'Y3', 18.21),
('buyout', 4, 'Y4', 13.89),
('buyout', 5, 'Y5', 10.15),
('buyout', 6, 'Y6', 3.86),
('buyout', 7, 'Y7', 1.41),
('buyout', 8, 'Y8', 1.50),
('buyout', 9, 'Y9', 1.82),
('buyout', 10, 'Y10', 0.41),
('buyout', 11, 'Y11', 0.85),
('buyout', 12, 'Y12', 0.77),
('buyout', 13, 'Y13', 0.12),
('buyout', 14, 'Y14', 0.63),
('buyout', 15, 'Y15', 0);

-- Insert sample distribution data
INSERT INTO distributions (scenario, year_number, year_label, percentage) VALUES
('buyout', 1, 'Y1', 0),
('buyout', 2, 'Y2', 0),
('buyout', 3, 'Y3', 1.97),
('buyout', 4, 'Y4', 4.49),
('buyout', 5, 'Y5', 11.58),
('buyout', 6, 'Y6', 10.77),
('buyout', 7, 'Y7', 10.7),
('buyout', 8, 'Y8', 18.85),
('buyout', 9, 'Y9', 23.02),
('buyout', 10, 'Y10', 26.1),
('buyout', 11, 'Y11', 23.02),
('buyout', 12, 'Y12', 16.47),
('buyout', 13, 'Y13', 13.53),
('buyout', 14, 'Y14', 6.74),
('buyout', 15, 'Y15', 4.85);

-- Create indexes for better query performance
CREATE INDEX idx_chart_data_scenario ON chart_data(scenario);
CREATE INDEX idx_capital_calls_scenario ON capital_calls(scenario);
CREATE INDEX idx_distributions_scenario ON distributions(scenario);

-- Display success message
SELECT 'Database schema created successfully!' AS status;
SELECT 'Sample data inserted for buyout scenario' AS status;
