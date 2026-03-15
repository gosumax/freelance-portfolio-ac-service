import Section from '../components/Section'

const benefits = [
  ['Быстрая реакция', 'Связываемся после заявки, уточняем симптомы и предлагаем ближайшее доступное время.'],
  ['Прозрачный подход', 'Перед ремонтом объясняем, в чем причина проблемы и какие работы действительно нужны.'],
  ['Аккуратный выезд', 'Работаем в квартирах, домах и офисах без лишнего беспорядка и навязанных услуг.'],
  ['Подходит для малого сервиса', 'Лендинг и админка выглядят как готовый рабочий кейс без лишней сложности.'],
]

function BenefitsSection() {
  return (
    <Section
      id="benefits"
      eyebrow="Почему обращаются к нам"
      title="Упор на скорость, понятность и аккуратный сервис"
      description="Клиенту важно быстро понять, что мастер приедет, разберется в проблеме и не навяжет лишнего."
      accent="light"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {benefits.map(([title, text], index) => (
          <div key={title} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-700">
              0{index + 1}
            </p>
            <h3 className="mt-3 text-xl font-semibold text-slate-900">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default BenefitsSection
