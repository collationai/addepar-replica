import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

// Generic query endpoint for flexibility
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sql, params } = body;

    if (!sql) {
      return NextResponse.json({
        success: false,
        error: 'SQL query is required',
      }, { status: 400 });
    }

    // Execute the query
    const result = await query(sql, params || []);

    return NextResponse.json({
      success: true,
      data: result.rows,
      rowCount: result.rowCount,
    });
  } catch (error) {
    console.error('Error executing query:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}

// GET endpoint to list tables
export async function GET() {
  try {
    const result = await query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);

    return NextResponse.json({
      success: true,
      tables: result.rows.map(row => row.table_name),
    });
  } catch (error) {
    console.error('Error listing tables:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
  }
}
