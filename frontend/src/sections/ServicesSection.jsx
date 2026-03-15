import Section from '../components/Section'

const services = [
  ['Диагностика неисправностей', 'Проверим, почему кондиционер перестал охлаждать, начал течь или шуметь.', 'от 1 500 ₽'],
  ['Ремонт кондиционеров', 'Устраним типовые поломки бытовых сплит-систем и согласуем работы до начала ремонта.', 'по диагностике'],
  ['Чистка и дезинфекция', 'Поможем убрать запах, загрязнения и снизить нагрузку на оборудование.', 'от 2 500 ₽'],
  ['Заправка фреоном', 'Проверим систему на утечку и аккуратно восстановим рабочее давление.', 'от 3 500 ₽'],
  ['Плановое обслуживание', 'Подготовим кондиционер к сезону и снизим риск поломки в жару.', 'от 2 800 ₽'],
  ['Выезд на коммерческие объекты', 'Работаем с офисами, салонами, магазинами и небольшими помещениями.', 'по запросу'],
]

function ServicesSection() {
  return (
    <Section
      id="services"
      eyebrow="Услуги"
      title="Что можно заказать через сайт"
      description="Собрали самые частые запросы, с которыми обращаются в сервис по кондиционерам."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map(([title, description, price]) => (
          <article
            key={title}
            className="rounded-3xl border border-white/10 bg-slate-950/50 p-5 transition hover:border-cyan-300/30 hover:bg-white/10"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                {price}
              </span>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
            <a href="#application" className="mt-5 inline-flex text-sm font-medium text-cyan-200 transition hover:text-cyan-100">
              Оставить заявку →
            </a>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default ServicesSection
