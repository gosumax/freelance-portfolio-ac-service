import Section from '../components/Section'

function ContactsSection() {
  return (
    <Section
      id="contacts"
      eyebrow="Контакты"
      title="Связаться с сервисом"
      description="Если удобнее, можно позвонить напрямую или оставить заявку через форму выше."
      accent="light"
    >
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-700">Телефон</p>
            <p className="mt-3 text-xl font-semibold text-slate-900">+7 (999) 123-45-67</p>
            <p className="mt-2 text-sm text-slate-600">Для срочных выездов и консультации по заявке.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-700">График</p>
            <p className="mt-3 text-xl font-semibold text-slate-900">Ежедневно, 09:00-21:00</p>
            <p className="mt-2 text-sm text-slate-600">Заявки с сайта принимаются круглосуточно.</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-700">Зона выезда</p>
            <p className="mt-3 text-xl font-semibold text-slate-900">Город и ближайшие районы</p>
            <p className="mt-2 text-sm text-slate-600">Частные адреса, офисы и небольшие коммерческие объекты.</p>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700">Перед выездом</p>
          <h3 className="mt-3 text-2xl font-semibold text-slate-900">Что лучше подготовить</h3>
          <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            <li>Кратко опишите симптом: не охлаждает, течет, шумит или не включается.</li>
            <li>Если знаете модель кондиционера, сообщите ее в заявке или по телефону.</li>
            <li>Укажите удобное время связи, чтобы мы быстро согласовали выезд.</li>
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default ContactsSection
