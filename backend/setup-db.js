const Pool = require("pg").Pool;

const pool = new Pool({
    user: "postgres",
    password: "postgres",
    database: "sr_database",
    host: "localhost",
    port: 5432
});

async function setupDatabase() {
    try {
        console.log('Connecting to sr_database...');
        
        // Create users table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                username VARCHAR(255) UNIQUE NOT NULL,
                first VARCHAR(255) NOT NULL,
                last VARCHAR(255) NOT NULL,
                password VARCHAR(255) NOT NULL,
                image VARCHAR(255)
            )
        `);
        console.log('Users table created/verified');

        // Create songs table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS songs (
                id SERIAL PRIMARY KEY,
                user_id INTEGER REFERENCES users(id),
                artist VARCHAR(255) NOT NULL,
                title VARCHAR(255) NOT NULL,
                date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                likes INTEGER DEFAULT 0
            )
        `);
        console.log('Songs table created/verified');

        // Create song_likes table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS song_likes (
                id SERIAL PRIMARY KEY,
                song_id INTEGER REFERENCES songs(id),
                user_id INTEGER REFERENCES users(id)
            )
        `);
        console.log('Song_likes table created/verified');

        console.log('Database setup completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Database setup error:', error.message);
        process.exit(1);
    }
}

setupDatabase();
