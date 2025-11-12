import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const diagnostics: any = {
      timestamp: new Date().toISOString(),
      connection: {
        host: process.env.DB_HOST || 'Not configured',
        port: process.env.DB_PORT || 'Not configured',
        database: process.env.DB_NAME || 'Not configured',
        user: process.env.DB_USER || 'Not configured',
        ssl: process.env.DB_SSL === 'true',
      },
      status: 'unknown',
      tables: [],
      queries: {
        expected: ['chart_data', 'capital_calls', 'distributions', 'scenario_metadata'],
        found: [],
        missing: [],
      },
      errors: [],
    };

    // Test basic connection
    try {
      const connectionTest = await query('SELECT NOW() as server_time, version() as version');
      diagnostics.status = 'connected';
      diagnostics.serverTime = connectionTest.rows[0].server_time;
      diagnostics.serverVersion = connectionTest.rows[0].version;
    } catch (error) {
      diagnostics.status = 'connection_failed';
      diagnostics.errors.push({
        type: 'connection',
        message: error instanceof Error ? error.message : 'Unknown connection error',
      });
      return NextResponse.json(diagnostics, { status: 500 });
    }

    // Get list of all tables
    try {
      const tablesResult = await query(`
        SELECT table_name, table_type
        FROM information_schema.tables
        WHERE table_schema = 'public'
        ORDER BY table_name
      `);
      diagnostics.tables = tablesResult.rows;

      const foundTableNames = tablesResult.rows.map((row: any) => row.table_name);
      diagnostics.queries.found = diagnostics.queries.expected.filter((t: string) =>
        foundTableNames.includes(t)
      );
      diagnostics.queries.missing = diagnostics.queries.expected.filter((t: string) =>
        !foundTableNames.includes(t)
      );
    } catch (error) {
      diagnostics.errors.push({
        type: 'tables',
        message: error instanceof Error ? error.message : 'Cannot list tables',
      });
    }

    // Test each expected table
    for (const tableName of diagnostics.queries.expected) {
      try {
        const countResult = await query(`SELECT COUNT(*) as count FROM ${tableName}`);
        diagnostics.queries.found.push({
          table: tableName,
          rowCount: parseInt(countResult.rows[0].count),
          status: 'accessible',
        });
      } catch (error) {
        diagnostics.errors.push({
          type: 'table_access',
          table: tableName,
          message: error instanceof Error ? error.message : 'Cannot access table',
        });
      }
    }

    // Get database size and statistics
    try {
      const sizeResult = await query(`
        SELECT
          pg_database.datname as database_name,
          pg_size_pretty(pg_database_size(pg_database.datname)) as database_size
        FROM pg_database
        WHERE datname = current_database()
      `);
      if (sizeResult.rows.length > 0) {
        diagnostics.databaseSize = sizeResult.rows[0].database_size;
      }
    } catch (error) {
      // Size query might fail with limited permissions
      diagnostics.warnings = diagnostics.warnings || [];
      diagnostics.warnings.push('Cannot retrieve database size (limited permissions)');
    }

    // Get current user permissions
    try {
      const permissionsResult = await query(`
        SELECT
          has_database_privilege(current_user, current_database(), 'CREATE') as can_create,
          has_database_privilege(current_user, current_database(), 'CONNECT') as can_connect,
          pg_has_role(current_user, 'pg_read_all_data', 'member') as has_read_all
      `);
      diagnostics.permissions = permissionsResult.rows[0];
    } catch (error) {
      diagnostics.warnings = diagnostics.warnings || [];
      diagnostics.warnings.push('Cannot check user permissions');
    }

    // Overall health status
    if (diagnostics.status === 'connected' && diagnostics.errors.length === 0) {
      diagnostics.health = 'healthy';
    } else if (diagnostics.status === 'connected' && diagnostics.errors.length > 0) {
      diagnostics.health = 'degraded';
    } else {
      diagnostics.health = 'unhealthy';
    }

    return NextResponse.json(diagnostics);
  } catch (error) {
    console.error('Database diagnostics error:', error);
    return NextResponse.json(
      {
        status: 'error',
        health: 'unhealthy',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
