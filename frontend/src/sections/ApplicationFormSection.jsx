import { useState } from 'react'
import Section from '../components/Section'
import { createApplication } from '../lib/api'

const initialState = {
  name: '',
  phone: '',
  service: '',
  preferred_time: '',
  comment: '',
}

function ApplicationFormSection() {
  const [formState, setFormState] = useState(initialState)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormState((current) => ({ ...current, [name]: value }))
    setError('')
    setSuccessMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccessMessage('')

    if (formState.name.trim().length < 2) {
      setError('Укажите имя, чтобы мы знали, как к вам обращаться.')
      return
    }

    if (formState.phone.trim().length < 6) {
      setError('Проверьте номер телефона. Он нужен для обратного звонка.')
      return
    }

    setIsSubmitting(true)

    try {
      await createApplication(formState)
      setSuccessMessage('Заявка отправлена. Мы скоро свяжемся с вами, чтобы уточнить проблему и удобное время.')
      setFormState(initialState)
    } catch (submitError) {
      setError(submitError.message || 'Не удалось отправить заявку. Попробуйте еще раз.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Section
      id="application"
      eyebrow="Заявка"
      title="Опишите проблему и оставьте контакты"
      description="Форма уже подключена к backend: обращение сохраняется в SQLite и сразу попадает в мини-админку."
    >
      <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="rounded-3xl bg-cyan-300 p-6 text-slate-950">
          <h3 className="text-2xl font-semibold">Быстрая заявка без лишней анкеты</h3>
          <p className="mt-4 text-sm leading-7">
            Достаточно имени и телефона. Если удобно, можно сразу указать тип услуги, желаемое
            время связи и коротко описать неисправность.
          </p>
          <div className="mt-6 space-y-3">
            {[
              'Ответим в рабочее время максимально быстро.',
              'Поможем понять, нужен ли ремонт, чистка или диагностика.',
              'Согласуем удобное время для звонка или выезда.',
            ].map((item) => (
              <div key={item} className="rounded-2xl bg-slate-950/10 px-4 py-3 text-sm font-medium">
                {item}
              </div>
            ))}
          </div>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Как к вам обращаться *</span>
              <input
                name="name"
                value={formState.name}
                onChange={handleChange}
                className="field"
                placeholder="Например: Андрей"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Телефон для связи *</span>
              <input
                name="phone"
                value={formState.phone}
                onChange={handleChange}
                className="field"
                placeholder="+7 (999) 000-00-00"
                required
              />
              <span className="mt-2 block text-xs text-slate-500">
                Используем только для связи по вашей заявке.
              </span>
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Что нужно сделать</span>
              <select
                name="service"
                value={formState.service}
                onChange={handleChange}
                className="select-field"
              >
                <option value="">Выберите услугу</option>
                <option value="diagnostics">Диагностика</option>
                <option value="repair">Ремонт</option>
                <option value="cleaning">Чистка</option>
                <option value="refill">Заправка</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-slate-300">Когда вам удобно ответить</span>
              <input
                name="preferred_time"
                value={formState.preferred_time}
                onChange={handleChange}
                className="field"
                placeholder="Например: после 18:00"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm text-slate-300">Опишите проблему</span>
            <textarea
              name="comment"
              value={formState.comment}
              onChange={handleChange}
              rows="5"
              className="field resize-none"
              placeholder="Например: кондиционер дует, но почти не охлаждает и появился шум"
            />
          </label>

          {successMessage ? (
            <div className="rounded-2xl border border-emerald-300/20 bg-emerald-300/10 px-4 py-3 text-sm text-emerald-200">
              {successMessage}
            </div>
          ) : null}
          {error ? (
            <div className="rounded-2xl border border-rose-300/20 bg-rose-300/10 px-4 py-3 text-sm text-rose-200">
              {error}
            </div>
          ) : null}

          <button type="submit" disabled={isSubmitting} className="button-primary w-full rounded-2xl">
            {isSubmitting ? 'Отправляем заявку...' : 'Отправить заявку'}
          </button>
        </form>
      </div>
    </Section>
  )
}

export default ApplicationFormSection
