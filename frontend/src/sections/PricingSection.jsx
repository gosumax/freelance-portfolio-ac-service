import Section from '../components/Section'

const prices = [
  ['Диагностика', 'от 1 500 ₽', 'Если кондиционер слабо охлаждает, шумит или не запускается.'],
  ['Чистка внутреннего блока', 'от 2 500 ₽', 'Подходит для сезонного обслуживания и устранения запаха.'],
  ['Заправка фреоном', 'от 3 500 ₽', 'Стоимость зависит от объема хладагента и состояния системы.'],
  ['Ремонт после диагностики', 'по согласованию', 'Точная сумма определяется после проверки неисправности.'],
]

function PricingSection() {
  return (
    <Section
      id="pricing"
      eyebrow="Стоимость"
      title="Ориентировочные цены на популярные работы"
      description="Точную стоимость мастер подтверждает после диагностики и оценки объема работ."
      accent="light"
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {prices.map(([title, price, note]) => (
          <div key={title} className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Услуга</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">{title}</p>
            <p className="mt-5 text-3xl font-semibold text-cyan-700">{price}</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">{note}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default PricingSection
