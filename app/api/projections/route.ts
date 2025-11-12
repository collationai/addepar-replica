import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const scenario = searchParams.get('scenario') || 'buyout';

    // Example query - adjust based on your actual database schema
    // This assumes you have tables for chart_data, capital_calls, and distributions

    // Fetch chart data
    const chartDataQuery = `
      SELECT * FROM chart_data
      WHERE scenario = $1
      ORDER BY year_number
    `;
    const chartResult = await query(chartDataQuery, [scenario]);

    // Fetch capital call data
    const capitalCallQuery = `
      SELECT * FROM capital_calls
      WHERE scenario = $1
      ORDER BY year_number
    `;
    const capitalCallResult = await query(capitalCallQuery, [scenario]);

    // Fetch distribution data
    const distributionQuery = `
      SELECT * FROM distributions
      WHERE scenario = $1
      ORDER BY year_number
    `;
    const distributionResult = await query(distributionQuery, [scenario]);

    // Fetch scenario metadata
    const metadataQuery = `
      SELECT * FROM scenario_metadata
      WHERE scenario = $1
    `;
    const metadataResult = await query(metadataQuery, [scenario]);

    return NextResponse.json({
      success: true,
      data: {
        chartData: chartResult.rows,
        capitalCallData: capitalCallResult.rows,
        distributionData: distributionResult.rows,
        metadata: metadataResult.rows[0] || {},
      },
    });
  } catch (error) {
    console.error('Error fetching projections:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      details: 'Make sure your database tables exist and credentials are correct',
    }, { status: 500 });
  }
}

// POST endpoint to create/update projection data
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { scenario, chartData, capitalCallData, distributionData, metadata } = body;

    // Start a transaction
    // Insert or update chart data
    if (chartData && chartData.length > 0) {
      for (const row of chartData) {
        await query(`
          INSERT INTO chart_data (scenario, year_number, year_label, capital_call, distribution, net_value)
          VALUES ($1, $2, $3, $4, $5, $6)
          ON CONFLICT (scenario, year_number)
          DO UPDATE SET capital_call = $4, distribution = $5, net_value = $6
        `, [scenario, row.yearNumber, row.yearLabel, row.capitalCall, row.distribution, row.netValue]);
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Data saved successfully',
    });
  } catch (error) {
    console.error('Error saving projections:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}
