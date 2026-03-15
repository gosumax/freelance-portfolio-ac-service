import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { loginAdmin, setAdminToken } from '../lib/api'

function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [credentials, setCredentials] = useState({ login: '', password: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const data = await loginAdmin(credentials)
      setAdminToken(data.token)
      navigate(location.state?.from || '/admin/applications', { replace: true })
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-[0.95fr_0.8fr]">
        <div className="panel hidden p-8 lg:block">
          <p className="section-kicker">Внутренняя панель</p>
          <h1 className="text-4xl font-semibold text-white">
            Просмотр заявок и быстрый перевод обращений в работу.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-slate-300">
            В админке оставлены только ключевые действия MVP: вход, просмотр заявок, смена статуса и удаление.
          </p>
          <div className="mt-8 grid gap-4">
            {[
              'Новые заявки появляются в списке сразу после отправки формы.',
              'Статусы помогают быстро увидеть, что уже взято в работу.',
              'Интерфейс остается компактным и понятным без CRM-перегруза.',
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="panel w-full p-7 md:p-8">
          <p className="section-kicker">Admin Login</p>
          <h2 className="text-3xl font-semibold text-white">Вход в админку</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Используйте логин и пароль из backend `.env`, чтобы открыть список заявок.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm text-slate-300">Логин администратора</span>
            <input
              className="field"
              value={credentials.login}
              onChange={(event) => setCredentials((current) => ({ ...current, login: event.target.value }))}
              placeholder="Например: admin"
              required
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm text-slate-300">Пароль</span>
            <input
              type="password"
              className="field"
              value={credentials.password}
              onChange={(event) =>
                setCredentials((current) => ({ ...current, password: event.target.value }))
              }
              placeholder="Введите пароль"
              required
            />
          </label>

          {error ? (
            <div className="rounded-2xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="button-primary w-full rounded-2xl"
          >
            {isSubmitting ? 'Проверяем данные...' : 'Открыть панель'}
          </button>
        </form>

          <p className="mt-4 text-xs leading-5 text-slate-500">
            Авторизация сохранена в простом MVP-виде без усложнения текущей архитектуры.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminLoginPage
