function FooterSection() {
  return (
    <footer
      id="footer"
      className="panel rounded-[2rem] bg-black/20 px-6 py-8 text-sm text-slate-400"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-white">AC Service</p>
          <p className="mt-2 max-w-xl">
            Демонстрационный MVP-кейс: коммерческий лендинг, форма заявок, SQLite и минимальная админка для обработки обращений.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="#contacts" className="transition hover:text-white">
            Контакты
          </a>
          <a href="/admin/login" className="transition hover:text-white">
            Админка
          </a>
        </div>
      </div>
      <div className="mt-6 border-t border-white/10 pt-6 text-xs text-slate-500">
        © AC Service. Одностраничный сайт сервиса ремонта и обслуживания кондиционеров.
      </div>
    </footer>
  )
}

export default FooterSection
