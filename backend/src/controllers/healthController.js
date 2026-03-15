function getHealth(request, response) {
  response.json({
    status: 'ok',
    service: 'ac-service-backend',
    timestamp: new Date().toISOString(),
  })
}

module.exports = {
  getHealth,
}
