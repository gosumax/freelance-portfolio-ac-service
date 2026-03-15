const { all, get, run } = require('../db/database')
const { notifyNewApplication } = require('../services/notificationService')
const { validateApplicationPayload, validateStatus } = require('../utils/validators')

async function createApplication(request, response) {
  const { error, value } = validateApplicationPayload(request.body || {})

  if (error) {
    response.status(400).json({ message: error })
    return
  }

  const result = await run(
    `
      INSERT INTO applications (name, phone, service, preferred_time, comment)
      VALUES (?, ?, ?, ?, ?)
    `,
    [value.name, value.phone, value.service, value.preferred_time, value.comment],
  )

  const application = await get('SELECT * FROM applications WHERE id = ?', [result.id])
  await notifyNewApplication(application)

  response.status(201).json({
    message: 'Application created successfully.',
    item: application,
  })
}

async function listApplications(request, response) {
  const rows = await all('SELECT * FROM applications ORDER BY datetime(created_at) DESC, id DESC')
  response.json({ items: rows })
}

async function updateApplicationStatus(request, response) {
  const { id } = request.params
  const { status } = request.body || {}

  if (!validateStatus(status)) {
    response.status(400).json({ message: 'Status is invalid.' })
    return
  }

  const result = await run('UPDATE applications SET status = ? WHERE id = ?', [status, id])

  if (!result.changes) {
    response.status(404).json({ message: 'Application not found.' })
    return
  }

  const application = await get('SELECT * FROM applications WHERE id = ?', [id])
  response.json({ message: 'Status updated successfully.', item: application })
}

async function deleteApplicationById(request, response) {
  const { id } = request.params
  const result = await run('DELETE FROM applications WHERE id = ?', [id])

  if (!result.changes) {
    response.status(404).json({ message: 'Application not found.' })
    return
  }

  response.json({ message: 'Application deleted successfully.' })
}

module.exports = {
  createApplication,
  listApplications,
  updateApplicationStatus,
  deleteApplicationById,
}
