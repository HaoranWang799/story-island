import { useNavigate } from 'react-router-dom'
import HeaderBar from '../components/ui/HeaderBar'
import { HELP_CATEGORIES, HELP_FAQS } from '../data/helpData'

export default function HelpCenterPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="帮助中心" subtitle="Help Center" onBack={() => navigate(-1)} />
      <main className="space-y-5 px-4 py-5">
        <section className="grid grid-cols-2 gap-3">
          {HELP_CATEGORIES.map(({ icon: Icon, label, count, color, bg }) => (
            <article key={label} className="rounded-[28px] border border-white bg-white/85 p-4">
              <div className="grid h-11 w-11 place-items-center rounded-2xl" style={{ color, backgroundColor: bg }}>
                <Icon size={22} />
              </div>
              <h2 className="mt-3 text-sm font-extrabold">{label}</h2>
              <p className="mt-1 text-xs font-semibold text-[#7A8EA8]">{count}</p>
            </article>
          ))}
        </section>
        <section className="space-y-3">
          {HELP_FAQS.map((faq) => (
            <article key={faq.q} className="rounded-[24px] border border-white bg-white/85 p-4">
              <h3 className="text-sm font-extrabold">{faq.q}</h3>
              <p className="mt-2 text-sm leading-6 text-[#5F7694]">{faq.a}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}
