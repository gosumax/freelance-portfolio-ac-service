const express = require('express')
const { createApplication } = require('../controllers/applicationsController')

const router = express.Router()

router.post('/applications', createApplication)

module.exports = router
