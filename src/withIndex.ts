// withIndex.ts
import { pool } from "./db";

async function addIndexAndTest() {
  console.log("Creating index...");
  await pool.query(`CREATE INDEX idx_email ON users(email);`);

  console.log("Running query after index...");
  const result = await pool.query(`
    EXPLAIN ANALYZE
    SELECT * FROM users WHERE email = $1;
  `, ["target@gmail.com"]);

const queryPlanRows: Array<{ 'QUERY PLAN': string }> = result.rows;
console.log(queryPlanRows.map(r => r['QUERY PLAN']).join("\n"));
}

addIndexAndTest();
