// db.ts
import { Pool } from "pg";

// Change database name here
const DB_NAME = "indexing_simulator";

export const pool = new Pool({
  user: "admin",
  host: "localhost",
  database: DB_NAME,
  password: "root",
  port: 5432,
});

// Try connecting — if DB doesn't exist, show helpful message
interface ConnectionError extends Error {
    message: string;
}

pool.connect()
    .then((): void => {
        console.log(`📡 Connected to PostgreSQL database: ${DB_NAME}`);
    })
    .catch((err: ConnectionError): void => {
        if (err.message.includes(`database "${DB_NAME}" does not exist`)) {
            console.error(`
❌ Database "${DB_NAME}" does NOT exist.

➡️ Please create it first using:
        createdb ${DB_NAME}

or using psql:
        psql -U postgres -c "CREATE DATABASE ${DB_NAME};"

After creating the database, run your setup script again.
`);
            process.exit(1);
        }

        // Other connection errors
        console.error("❌ PostgreSQL connection error:", err);
        process.exit(1);
    });
