import Section from '../components/Section'

const steps = [
  ['Заявка', 'Оставляете имя, телефон и короткое описание проблемы.'],
  ['Уточнение деталей', 'Мы перезваниваем, узнаем модель, симптомы и удобное время.'],
  ['Выезд и диагностика', 'Мастер приезжает на объект и проверяет систему на месте.'],
  ['Ремонт или обслуживание', 'После согласования выполняем работы и переводим заявку в нужный статус.'],
]

function HowItWorksSection() {
  return (
    <Section
      id="workflow"
      eyebrow="Как проходит работа"
      title="Понятный сценарий от заявки до выполненной работы"
      description="Без длинных переписок и сложных этапов: заявка, звонок, выезд, результат."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {steps.map(([title, text], index) => (
          <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Шаг {index + 1}</p>
            <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default HowItWorksSection
