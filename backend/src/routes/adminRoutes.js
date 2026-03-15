const express = require('express')
const { login } = require('../controllers/adminController')
const {
  deleteApplicationById,
  listApplications,
  updateApplicationStatus,
} = require('../controllers/applicationsController')
const { requireAdminAuth } = require('../middleware/auth')

const router = express.Router()

router.post('/admin/login', login)
router.get('/admin/applications', requireAdminAuth, listApplications)
router.patch('/admin/applications/:id/status', requireAdminAuth, updateApplicationStatus)
router.delete('/admin/applications/:id', requireAdminAuth, deleteApplicationById)

module.exports = router
