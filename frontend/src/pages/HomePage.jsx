import ApplicationFormSection from '../sections/ApplicationFormSection'
import BenefitsSection from '../sections/BenefitsSection'
import ContactsSection from '../sections/ContactsSection'
import FAQSection from '../sections/FAQSection'
import FooterSection from '../sections/FooterSection'
import HeroSection from '../sections/HeroSection'
import HowItWorksSection from '../sections/HowItWorksSection'
import PricingSection from '../sections/PricingSection'
import ReviewsSection from '../sections/ReviewsSection'
import ServicesSection from '../sections/ServicesSection'

const navigation = [
  ['hero', 'Главная'],
  ['services', 'Услуги'],
  ['benefits', 'Преимущества'],
  ['workflow', 'Как работаем'],
  ['pricing', 'Стоимость'],
  ['reviews', 'Отзывы'],
  ['faq', 'FAQ'],
  ['application', 'Заявка'],
  ['contacts', 'Контакты'],
]

function HomePage() {
  return (
    <div className="pb-12">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
        <div className="page-shell flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
          <a href="#hero" className="flex items-center gap-3 text-lg font-semibold tracking-wide text-cyan-100">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-300/15 text-sm text-cyan-200 ring-1 ring-cyan-200/20">
              AC
            </span>
            <span>
              AC Service
              <span className="block text-xs font-normal tracking-normal text-slate-400">
                Ремонт и обслуживание кондиционеров
              </span>
            </span>
          </a>
          <nav className="flex flex-wrap gap-2 text-sm text-slate-300">
            {navigation.map(([href, label]) => (
              <a
                key={href}
                href={`#${href}`}
                className="rounded-full border border-transparent px-3 py-2 transition hover:border-white/10 hover:bg-white/10 hover:text-white"
              >
                {label}
              </a>
            ))}
            <a href="#application" className="button-primary px-4 py-2 text-sm">
              Оставить заявку
            </a>
          </nav>
        </div>
      </header>

      <main className="page-shell flex flex-col gap-6 pt-6 md:gap-8">
        <HeroSection />
        <ServicesSection />
        <BenefitsSection />
        <HowItWorksSection />
        <PricingSection />
        <ReviewsSection />
        <FAQSection />
        <ApplicationFormSection />
        <ContactsSection />
        <FooterSection />
      </main>
    </div>
  )
}

export default HomePage
