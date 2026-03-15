import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  clearAdminToken,
  deleteApplication,
  fetchApplications,
  updateApplicationStatus,
} from '../lib/api'

const statuses = ['new', 'in_progress', 'done']
const serviceMap = {
  diagnostics: 'Диагностика',
  repair: 'Ремонт',
  cleaning: 'Чистка',
  refill: 'Заправка',
}
const statusMap = {
  new: {
    label: 'Новая',
    className: 'bg-sky-400/15 text-sky-200 ring-1 ring-sky-300/20',
  },
  in_progress: {
    label: 'В работе',
    className: 'bg-amber-400/15 text-amber-200 ring-1 ring-amber-300/20',
  },
  done: {
    label: 'Завершена',
    className: 'bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-300/20',
  },
}

function formatCreatedAt(value) {
  if (!value) {
    return '-'
  }

  const date = new Date(value.replace(' ', 'T'))

  if (Number.isNaN(date.getTime())) {
    return value
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

function getServiceLabel(value) {
  return serviceMap[value] || value || 'Не указана'
}

function AdminApplicationsPage() {
  const navigate = useNavigate()
  const [applications, setApplications] = useState([])
  const [statusFilter, setStatusFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const loadApplications = async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await fetchApplications()
      setApplications(data.items)
    } catch (loadError) {
      setError(loadError.message)
      if (loadError.message.toLowerCase().includes('unauthorized')) {
        clearAdminToken()
        navigate('/admin/login', { replace: true })
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadApplications()
  }, [])

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await updateApplicationStatus(id, nextStatus)
      await loadApplications()
    } catch (updateError) {
      setError(updateError.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteApplication(id)
      await loadApplications()
    } catch (deleteError) {
      setError(deleteError.message)
    }
  }

  const filteredApplications = applications.filter((item) =>
    statusFilter === 'all' ? true : item.status === statusFilter,
  )

  return (
    <div className="min-h-screen px-4 py-8 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="panel p-6 md:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="section-kicker">Admin Panel</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">Заявки с сайта</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
              Аккуратная MVP-панель для демо: просмотр обращений, смена статуса и удаление без лишней CRM-логики.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              className="select-field w-auto min-w-[180px]"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="all">Все статусы</option>
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {statusMap[status].label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                clearAdminToken()
                navigate('/admin/login', { replace: true })
              }}
              className="button-secondary rounded-2xl px-4 py-3 text-sm"
            >
              Выйти
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">Всего заявок</p>
            <p className="mt-2 text-3xl font-semibold text-white">{applications.length}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">Новых</p>
            <p className="mt-2 text-3xl font-semibold text-sky-200">
              {applications.filter((item) => item.status === 'new').length}
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">В работе</p>
            <p className="mt-2 text-3xl font-semibold text-amber-200">
              {applications.filter((item) => item.status === 'in_progress').length}
            </p>
          </div>
        </div>

        {error ? (
          <div className="mt-6 rounded-2xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        ) : null}

        {isLoading ? (
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="animate-pulse rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="h-4 w-24 rounded bg-white/10" />
                <div className="mt-4 h-6 w-40 rounded bg-white/10" />
                <div className="mt-6 space-y-3">
                  <div className="h-4 rounded bg-white/10" />
                  <div className="h-4 rounded bg-white/10" />
                  <div className="h-4 w-3/4 rounded bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
          <div className="mt-8 hidden overflow-x-auto xl:block">
            <table className="min-w-full border-separate border-spacing-y-3 text-left text-sm text-slate-200">
              <thead>
                <tr className="text-slate-400">
                  <th className="px-3">ID</th>
                  <th className="px-3">Клиент</th>
                  <th className="px-3">Телефон</th>
                  <th className="px-3">Услуга</th>
                  <th className="px-3">Время связи</th>
                  <th className="px-3">Комментарий</th>
                  <th className="px-3">Статус</th>
                  <th className="px-3">Создана</th>
                  <th className="px-3">Действия</th>
                </tr>
              </thead>
              <tbody>
                {filteredApplications.map((item) => (
                  <tr key={item.id} className="rounded-2xl bg-white/5 ring-1 ring-white/10">
                    <td className="rounded-l-2xl px-3 py-4">{item.id}</td>
                    <td className="px-3 py-4">{item.name}</td>
                    <td className="px-3 py-4">{item.phone}</td>
                    <td className="px-3 py-4">{getServiceLabel(item.service)}</td>
                    <td className="px-3 py-4">{item.preferred_time || 'Любое время'}</td>
                    <td className="max-w-xs px-3 py-4 text-slate-300">{item.comment || '-'}</td>
                    <td className="px-3 py-4">
                      <div className={`mb-3 status-badge ${statusMap[item.status]?.className || ''}`}>
                        {statusMap[item.status]?.label || item.status}
                      </div>
                      <select
                        className="select-field w-[160px] px-3 py-2"
                        value={item.status}
                        onChange={(event) => handleStatusChange(item.id, event.target.value)}
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {statusMap[status].label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-4">{formatCreatedAt(item.created_at)}</td>
                    <td className="rounded-r-2xl px-3 py-4">
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="rounded-xl border border-rose-300/30 px-3 py-2 font-medium text-rose-200 transition hover:bg-rose-300/10"
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid gap-4 xl:hidden">
            {filteredApplications.map((item) => (
              <article key={item.id} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Заявка #{item.id}</p>
                    <h2 className="mt-2 text-xl font-semibold text-white">{item.name}</h2>
                    <p className="mt-1 text-sm text-slate-300">{item.phone}</p>
                  </div>
                  <span className={`status-badge ${statusMap[item.status]?.className || ''}`}>
                    {statusMap[item.status]?.label || item.status}
                  </span>
                </div>

                <dl className="mt-5 grid gap-4 md:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">Услуга</dt>
                    <dd className="mt-1 text-sm text-slate-200">{getServiceLabel(item.service)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">Время связи</dt>
                    <dd className="mt-1 text-sm text-slate-200">{item.preferred_time || 'Любое время'}</dd>
                  </div>
                  <div className="md:col-span-2">
                    <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">Комментарий</dt>
                    <dd className="mt-1 text-sm leading-6 text-slate-300">{item.comment || 'Без комментария'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] text-slate-500">Создана</dt>
                    <dd className="mt-1 text-sm text-slate-200">{formatCreatedAt(item.created_at)}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-col gap-3 md:flex-row">
                  <select
                    className="select-field"
                    value={item.status}
                    onChange={(event) => handleStatusChange(item.id, event.target.value)}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {statusMap[status].label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="rounded-2xl border border-rose-300/30 px-4 py-3 font-medium text-rose-200 transition hover:bg-rose-300/10"
                  >
                    Удалить заявку
                  </button>
                </div>
              </article>
            ))}
          </div>

          {!filteredApplications.length ? (
            <div className="mt-8 rounded-3xl border border-dashed border-white/10 bg-white/5 px-6 py-12 text-center">
              <p className="text-lg font-semibold text-white">Пока нет заявок</p>
              <p className="mt-2 text-sm text-slate-400">
                Когда посетитель отправит форму с лендинга, обращение появится здесь автоматически.
              </p>
            </div>
          ) : null}
          </>
        )}
      </div>
      </div>
    </div>
  )
}

export default AdminApplicationsPage
