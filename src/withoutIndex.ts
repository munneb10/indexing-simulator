// withoutIndex.ts
import { pool } from "./db";

async function testWithoutIndex() {
  const key = "target@gmail.com"; // make sure this exists

  const result = await pool.query(`
    EXPLAIN ANALYZE
    SELECT * FROM users WHERE email = $1;
  `, [key]);

interface QueryPlanRow {
    'QUERY PLAN': string;
}

const queryPlans: string = (result.rows as QueryPlanRow[])
    .map(r => r['QUERY PLAN'])
    .join("\n");

console.log(queryPlans);
}

testWithoutIndex();
