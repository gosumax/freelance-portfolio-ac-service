const path = require('path')
const dotenv = require('dotenv')

dotenv.config({ quiet: true })

function parseAllowedOrigins(value) {
  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
}

module.exports = {
  port: Number(process.env.PORT || 3001),
  corsAllowedOrigins: parseAllowedOrigins(
    process.env.CORS_ALLOWED_ORIGIN || process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  ),
  adminLogin: process.env.ADMIN_LOGIN || 'admin',
  adminPassword: process.env.ADMIN_PASSWORD || 'admin123',
  adminToken: process.env.ADMIN_TOKEN || 'local-admin-token',
  sqliteDbPath:
    process.env.SQLITE_DB_PATH || path.join(__dirname, '..', '..', 'data', 'app.db'),
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '',
  telegramChatId: process.env.TELEGRAM_CHAT_ID || '',
}
