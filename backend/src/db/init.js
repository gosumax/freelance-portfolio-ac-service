const { run } = require('./database')

async function initializeDatabase() {
  await run(`
    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      service TEXT,
      preferred_time TEXT,
      comment TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `)
}

module.exports = {
  initializeDatabase,
}
