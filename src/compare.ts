// compare.ts
import { pool } from "./db";

async function run() {
  console.log("🔍 Running WITHOUT index...");
  const without = await pool.query(
    `EXPLAIN ANALYZE SELECT * FROM users WHERE email='target@gmail.com';`
  );

  console.log(without.rows.map(r => r["QUERY PLAN"]).join("\n"));

  console.log("\n⚡ Creating index...");
  await pool.query(`CREATE INDEX IF NOT EXISTS idx_email ON users(email);`);

  console.log("\n⚡ Running WITH index...");
  const withIdx = await pool.query(
    `EXPLAIN ANALYZE SELECT * FROM users WHERE email='target@gmail.com';`
  );

  console.log(withIdx.rows.map(r => r["QUERY PLAN"]).join("\n"));
}

run();
