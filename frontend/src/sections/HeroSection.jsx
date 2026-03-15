function HeroSection() {
  return (
    <section
      id="hero"
      className="panel overflow-hidden border-cyan-300/20 bg-gradient-to-br from-cyan-400/15 via-slate-900/90 to-slate-950 p-6 md:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <p className="section-kicker text-cyan-200">Выезд мастера по городу и ближайшим районам</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Ремонт и обслуживание кондиционеров без затяжных согласований и непонятных цен.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Чистка, диагностика, заправка и ремонт бытовых сплит-систем. Оставьте заявку, и мы
            перезвоним, уточним симптомы и предложим ближайшее окно для выезда.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#application" className="button-primary">
              Вызвать мастера
            </a>
            <a href="#pricing" className="button-secondary">
              Посмотреть цены
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ['Выезд в день обращения', 'если есть свободное окно в расписании'],
              ['Понятная диагностика', 'объясняем причину поломки до начала работ'],
              ['Гарантия на работы', 'фиксируем договоренности без лишней бюрократии'],
            ].map(([title, subtitle]) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-lg font-semibold text-white">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur">
          <div className="mb-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200">
                Что делаем
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-white">Основные направления</h2>
            </div>
            <div className="rounded-2xl border border-cyan-200/20 bg-cyan-300/10 px-4 py-3 text-right">
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-100">Связь после заявки</p>
              <p className="mt-1 text-lg font-semibold text-white">обычно 10-15 минут</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Диагностика', 'Если кондиционер шумит, течет или плохо охлаждает, быстро находим причину.'],
              ['Чистка', 'Промываем блоки и убираем запахи, пыль и накопившиеся загрязнения.'],
              ['Заправка', 'Проверяем герметичность и корректно восстанавливаем уровень хладагента.'],
              ['Ремонт', 'Меняем неисправные узлы и возвращаем технику в рабочее состояние.'],
            ].map(([title, description]) => (
              <div key={title} className="rounded-3xl bg-slate-950/50 p-5">
                <p className="font-semibold text-cyan-200">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
