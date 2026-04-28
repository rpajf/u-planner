import postgres from 'postgres'

const sql = postgres(process.env.DATABASE_URL!)

async function check() {
  const result = await sql`SELECT version(), current_database(), current_user`
  console.log('✓ Connected')
  console.log(`  Database : ${result[0].current_database}`)
  console.log(`  User     : ${result[0].current_user}`)
  console.log(`  Version  : ${result[0].version.split(' ').slice(0, 2).join(' ')}`)
  await sql.end()
}

check().catch(err => {
  console.error('✗ Connection failed:', err.message)
  process.exit(1)
})
