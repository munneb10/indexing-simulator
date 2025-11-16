// setup.ts
import { pool } from "./db";

async function main() {
  console.log("🧨 Resetting database...");

  // Drop old index if exists
  await pool.query(`DROP INDEX IF EXISTS idx_email;`);

  // Drop table if exists
  await pool.query(`DROP TABLE IF EXISTS users;`);

  // Recreate table
  console.log("📦 Creating table...");
  await pool.query(`
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      email TEXT,
      age INT,
      city TEXT
    );
  `);

  console.log("📥 Inserting 1,000,000 rows...");
  const batchSize = 10000;

  for (let i = 0; i < 100; i++) {
    await pool.query(`
      INSERT INTO users (email, age, city)
      SELECT
        md5(random()::text) || '@gmail.com',
        (random()*70)::int,
        'City-' || ((random()*50)::int)
      FROM generate_series(1, ${batchSize});
    `);

    if ((i + 1) % 10 === 0) {
      console.log(`Inserted ${((i + 1) * batchSize).toLocaleString()} rows...`);
    }
  }

  console.log("✅ Setup complete! Total inserted: 1,000,000 rows.");
  process.exit(0);
}

main().catch((err) => {
  console.error("❌ Setup error:", err);
  process.exit(1);
});
