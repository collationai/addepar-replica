import { config } from 'dotenv';
import { readFileSync } from 'fs';
import { join } from 'path';
import { getPool } from '../lib/db';

// Load environment variables from .env.local
config({ path: '.env.local' });

async function setupDatabase() {
  console.log('🚀 Starting database setup...\n');

  try {
    // Test connection first
    const pool = getPool();
    await pool.query('SELECT NOW()');
    console.log('✅ Database connection successful\n');

    // Read the schema file
    const schemaPath = join(process.cwd(), 'database', 'schema.sql');
    const schema = readFileSync(schemaPath, 'utf-8');

    // Split by semicolons and execute each statement
    const statements = schema
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'));

    console.log(`📝 Executing ${statements.length} SQL statements...\n`);

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];
      if (statement) {
        try {
          const result = await pool.query(statement);
          if (result.rows && result.rows.length > 0 && result.rows[0].status) {
            console.log(`✅ ${result.rows[0].status}`);
          }
        } catch (error) {
          if (error instanceof Error) {
            console.error(`❌ Error executing statement ${i + 1}:`, error.message);
          }
        }
      }
    }

    console.log('\n✅ Database setup completed successfully!');
    console.log('\n📊 You can now use the application with your PostgreSQL database.');

    process.exit(0);
  } catch (error) {
    console.error('\n❌ Database setup failed:', error);
    console.error('\nPlease check your database credentials in .env.local');
    process.exit(1);
  }
}

setupDatabase();
