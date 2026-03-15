const { db, run } = require('../src/db/database')
const { initializeDatabase } = require('../src/db/init')

const demoApplications = [
  {
    name: 'Андрей Смирнов',
    phone: '+7 (999) 123-45-67',
    service: 'repair',
    preferred_time: 'Сегодня после 18:00',
    comment: 'Сплит-система включается, но почти не охлаждает комнату.',
    status: 'new',
  },
  {
    name: 'Елена Воробьева',
    phone: '+7 (921) 555-31-10',
    service: 'cleaning',
    preferred_time: 'Завтра с 10:00 до 13:00',
    comment: 'Нужна сезонная чистка перед летом, появился неприятный запах.',
    status: 'new',
  },
  {
    name: 'Игорь Киселев',
    phone: '+7 (903) 440-28-91',
    service: 'diagnostics',
    preferred_time: 'В будни после 19:00',
    comment: 'После включения слышен треск, наружный блок работает нестабильно.',
    status: 'in_progress',
  },
  {
    name: 'Марина Орлова',
    phone: '+7 (916) 200-77-44',
    service: 'refill',
    preferred_time: 'В любое время до 16:00',
    comment: 'Похоже, не хватает фреона, охлаждение стало заметно слабее.',
    status: 'in_progress',
  },
  {
    name: 'Сергей Павлов',
    phone: '+7 (905) 888-12-12',
    service: 'repair',
    preferred_time: 'Сегодня до 21:00',
    comment: 'После скачка напряжения кондиционер перестал включаться.',
    status: 'done',
  },
  {
    name: 'Ольга Мельникова',
    phone: '+7 (911) 710-54-32',
    service: 'cleaning',
    preferred_time: 'В субботу после 12:00',
    comment: 'Нужна чистка двух внутренних блоков в квартире.',
    status: 'done',
  },
  {
    name: 'Дмитрий Захаров',
    phone: '+7 (925) 601-17-89',
    service: 'diagnostics',
    preferred_time: 'После 15:00, предварительно позвонить',
    comment: 'Офисный кондиционер капает и издает шум при работе.',
    status: 'new',
  },
]

async function seedDemoApplications() {
  await initializeDatabase()
  await run('DELETE FROM applications')

  for (const item of demoApplications) {
    await run(
      `
        INSERT INTO applications (name, phone, service, preferred_time, comment, status)
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      [item.name, item.phone, item.service, item.preferred_time, item.comment, item.status],
    )
  }

  console.log(`Inserted ${demoApplications.length} demo applications.`)
}

seedDemoApplications()
  .then(() => {
    db.close()
  })
  .catch((error) => {
    console.error('Failed to seed demo applications.', error)
    db.close(() => process.exit(1))
  })
