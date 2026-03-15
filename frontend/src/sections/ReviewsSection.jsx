import Section from '../components/Section'

const reviews = [
  ['Ирина, квартира', 'Почистили кондиционер, убрали запах и объяснили, как дальше обслуживать систему. Приехали в тот же день.'],
  ['Алексей, офис', 'Быстро нашли причину, почему блок перестал нормально охлаждать. После ремонта все работает тихо и стабильно.'],
  ['Марина, дом', 'Оставила заявку с телефона, связались быстро, уточнили проблему и без лишних разговоров назначили время.'],
]

function ReviewsSection() {
  return (
    <Section
      id="reviews"
      eyebrow="Отзывы"
      title="Что говорят клиенты после выезда"
      description="Короткие живые отзывы помогают странице выглядеть как реальный сервисный сайт."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {reviews.map(([name, text]) => (
          <article key={name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex gap-1 text-cyan-200">
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
              <span>★</span>
            </div>
            <p className="mt-4 text-lg font-semibold text-white">{name}</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}

export default ReviewsSection
