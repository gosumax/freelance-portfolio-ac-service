const allowedStatuses = new Set(['new', 'in_progress', 'done'])

function normalizeText(value) {
  return typeof value === 'string' ? value.trim() : ''
}

function validateApplicationPayload(payload) {
  const normalized = {
    name: normalizeText(payload.name),
    phone: normalizeText(payload.phone),
    service: normalizeText(payload.service),
    preferred_time: normalizeText(payload.preferred_time),
    comment: normalizeText(payload.comment),
  }

  if (!normalized.name || normalized.name.length < 2) {
    return { error: 'Name is required and must be at least 2 characters long.' }
  }

  if (!normalized.phone || normalized.phone.length < 6) {
    return { error: 'Phone is required and must be at least 6 characters long.' }
  }

  if (normalized.comment.length > 1000) {
    return { error: 'Comment must be 1000 characters or fewer.' }
  }

  return { value: normalized }
}

function validateStatus(status) {
  return allowedStatuses.has(status)
}

module.exports = {
  allowedStatuses: [...allowedStatuses],
  validateApplicationPayload,
  validateStatus,
}
