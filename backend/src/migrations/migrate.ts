import postgres from "postgres";
import fs from "fs";
import path from "path";

const sql = postgres(process.env.DATABASE_URL!);

// const readMigrationDirectory = () => {
//   const migrationsDir = path.join(process.cwd(), "src/migrations");
//   const files = fs
//     .readdirSync(migrationsDir)
//     .filter((f) => f.endsWith(".sql"))
//     .sort();
//   console.log("files");
//   return files;
// };

// const checkExistingMigrations = async () => {
//   const existingMigrations = await sql`
//     select * from _migrations
//     `;
//   const migrationsMap = existingMigrations.map(r => r.filename)

//   console.log("c", migrationsMap);
//   return migrationsMap;
// };
// checkExistingMigrations().catch(e => console.log(e))

async function migrate() {
//   const migrationsDir = path.join(__dirname, ".");
  const migrationsDir = path.join(process.cwd(), "src/migrations");
  const existingMigrations = await sql`
    select * from _migrations
    `;
  const migrationsMap = existingMigrations.map((r) => r.filename);
  console.log('m',migrationsMap);
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith(".sql"))
    .sort();
   const newMigrations = files.filter(m => !migrationsMap.includes(m)) 
   console.log('new', newMigrations);

  for (const file of newMigrations) {
    const filepath = path.join(migrationsDir, file);
    const query = fs.readFileSync(filepath, "utf-8");
    console.log(`Running ${file}...`);
    await sql.unsafe(query);
    await sql`INSERT INTO _migrations (filename) VALUES (${file})`
    console.log(`✓ ${file}`);
  }

//   await sql.end();
}

migrate().catch((err) => {
  console.error(err);
  process.exit(1);
});
