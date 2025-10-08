const Pool = require("pg").Pool;

const pool = new Pool({
    user: "postgres",
    password: "postgres",
    database: "postgres", // Connect to default database first
    host: "localhost",
    port: 5432
});

async function testConnection() {
    try {
        const result = await pool.query('SELECT NOW()');
        console.log('Database connected successfully:', result.rows[0]);
        
        // Check if sr_database exists
        const dbCheck = await pool.query("SELECT 1 FROM pg_database WHERE datname = 'sr_database'");
        if (dbCheck.rows.length === 0) {
            console.log('Creating sr_database...');
            await pool.query('CREATE DATABASE sr_database');
            console.log('Database created successfully');
        } else {
            console.log('sr_database already exists');
        }
        
        process.exit(0);
    } catch (error) {
        console.error('Database connection error:', error.message);
        process.exit(1);
    }
}

testConnection();
