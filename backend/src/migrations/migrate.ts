import postgres from 'postgres'
import fs from 'fs'
import path from 'path'

const sql = postgres(process.env.DATABASE_URL!)

async function migrate() {
  const migrationsDir = path.join(__dirname, '.')

  const files = fs
    .readdirSync(migrationsDir)
    .filter(f => f.endsWith('.sql'))
    .sort()

  for (const file of files) {
    const filepath = path.join(migrationsDir, file)
    const query = fs.readFileSync(filepath, 'utf-8')
    console.log(`Running ${file}...`)
    await sql.unsafe(query)
    console.log(`✓ ${file}`)
  }

  await sql.end()
}

migrate().catch(err => {
  console.error(err)
  process.exit(1)
})
