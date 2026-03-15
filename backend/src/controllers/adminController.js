const { adminLogin, adminPassword, adminToken } = require('../config/env')

function login(request, response) {
  const { login: loginValue, password } = request.body || {}

  if (loginValue !== adminLogin || password !== adminPassword) {
    response.status(401).json({ message: 'Invalid login or password.' })
    return
  }

  response.json({
    token: adminToken,
    user: {
      login: adminLogin,
    },
  })
}

module.exports = {
  login,
}
