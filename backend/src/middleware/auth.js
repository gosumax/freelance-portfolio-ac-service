const { adminToken } = require('../config/env')

function requireAdminAuth(request, response, next) {
  const authorization = request.headers.authorization || ''
  const [, token] = authorization.split(' ')

  if (!token || token !== adminToken) {
    response.status(401).json({ message: 'Unauthorized' })
    return
  }

  next()
}

module.exports = {
  requireAdminAuth,
}
