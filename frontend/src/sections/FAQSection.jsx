import Section from '../components/Section'

const items = [
  ['Как быстро вы связываетесь после заявки?', 'Обычно перезваниваем в течение 10-15 минут в рабочее время.'],
  ['Нужно ли заранее знать точную модель кондиционера?', 'Нет, достаточно описать проблему. Если модель знаете, это ускорит диагностику.'],
  ['Работаете только с квартирами?', 'Нет, выезжаем также в офисы, салоны, магазины и небольшие коммерческие помещения.'],
  ['Можно заказать только чистку без ремонта?', 'Да, профилактическая чистка и обслуживание доступны как отдельная услуга.'],
]

function FAQSection() {
  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Частые вопросы перед вызовом мастера"
      description="Здесь собраны базовые ответы, которые помогают быстрее принять решение и оставить заявку."
      accent="light"
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {items.map(([question, answer]) => (
          <div key={question} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-900">{question}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-700">{answer}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default FAQSection
