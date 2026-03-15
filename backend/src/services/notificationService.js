async function notifyNewApplication() {
  return {
    delivered: false,
    reason: 'Telegram integration is intentionally stubbed for this MVP stage.',
  }
}

module.exports = {
  notifyNewApplication,
}
