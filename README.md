# 📖 **Indexing Simulator But Make It PostgreSQL**

*A tiny project about a big concept (and the drama behind slow queries).*

---

## 🎬 **The Story**

Once upon a time (two days ago), I wrote a simple SELECT query:

```sql
SELECT * FROM users WHERE email = 'someone@gmail.com';
```

I pressed enter.
And PostgreSQL said:

```
Seq Scan on users... (took forever)
Rows Removed by Filter: 999,999
```

I swear I heard my laptop whisper “bro… why would you do this to me?”

That’s when I realized:

👉 **I had 1 million rows.**
👉 **I had no index.**
👉 **Postgres was scanning *every single row* like a lost detective with no clues.**

So I created a tiny project *an indexing simulator* to show EXACTLY what happens inside PostgreSQL when you think your query is “simple”.

---

## 🌋 **Why This Project Exists**

This wasn’t meant to be a big system.
Just a small, clean demonstration of:

* how Postgres behaves **without** an index
* how Postgres behaves **after** building an index
* how the **query planner** decides the execution path
* how `Seq Scan` turns into `Index Scan`
* how the execution time drops from **80ms → 0.2ms**

It’s like watching your slow query go through a **glow-up transformation**.

---

## ⚡ **What This Project Actually Does**

When you run:

```
npm run compare
```

You get something like:

```
🔍 Running WITHOUT index...
Seq Scan on users
Rows Removed by Filter: 999999
Execution Time: 82.112 ms

⚡ Creating index...

🌱 Running WITH index...
Index Scan using idx_email on users
Execution Time: 0.237 ms
```

And suddenly everything makes sense.

---

## 🏗️ **How It Works (Under the Hood)**

This project:

1. Creates a PostgreSQL table `users`
2. Inserts **1,000,000 random rows**
3. Runs a search query **without** an index
   → PostgreSQL uses a **Sequential Scan**
4. Creates an index on `email`
5. Runs the same query again
   → PostgreSQL switches to an **Index Scan**
6. Displays the full `EXPLAIN ANALYZE` output
7. Shows the exact speed difference

Absolutely minimal.
Ridiculously illustrative.
And surprisingly satisfying.

---

## 🧪 **Try It Yourself**

### **1. Create the database**

```
createdb indexing_simulator
```

(If you forget, the project WILL roast you politely.)

### **2. Install dependencies**

```
npm install
```

### **3. Setup the data**

```
npm run setup
```

→ Drops old tables
→ Inserts 1 million rows
→ Shows progress

### **4. Compare both worlds**

```
npm run compare
```

Enjoy the magic.

---

## 🧠 What You’ll Learn (Effortlessly)

* Why indexes exist
* How PostgreSQL chooses between Seq Scan vs Index Scan
* Why big databases feel slow without indexes
* Why adding an index sometimes makes your writes slower
* Why query planning matters more than the query

This is one of those tiny projects that suddenly teaches you **real engineering**.

---

## 🧩 Closing Thoughts

This project is intentionally small.
Because small projects are where concepts become clear.

If you’re a beginner → you’ll finally understand indexes.
If you’re intermediate → you’ll appreciate how PostgreSQL thinks.
If you’re advanced → you’ll smile because you’ve *felt this pain before*.

Either way welcome to the world of query planning.
And may your future queries always use index scans. ✨