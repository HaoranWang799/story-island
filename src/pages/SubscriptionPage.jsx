import { useNavigate } from 'react-router-dom'
import { BadgeCheck } from 'lucide-react'
import HeaderBar from '../components/ui/HeaderBar'
import { SUBSCRIPTION_PLANS } from '../data/subscriptionPlans'

export default function SubscriptionPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="故事会员" subtitle="Story Plans" onBack={() => navigate(-1)} />
      <main className="space-y-4 px-4 py-5">
        {SUBSCRIPTION_PLANS.map((plan) => (
          <article key={plan.name} className="rounded-[30px] border border-white bg-white/85 p-5 shadow-[0_12px_28px_rgba(77,163,255,0.12)]">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold">{plan.name}</h2>
              {plan.hot && <span className="rounded-full bg-[#FFF2B8] px-3 py-1 text-xs font-bold text-[#7A5C12]">推荐</span>}
            </div>
            <div className="mt-3 text-3xl font-black text-[#3A8DFF]">{plan.price}</div>
            <div className="mt-4 space-y-2">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm font-semibold text-[#425772]">
                  <BadgeCheck size={17} className="text-[#5BBE7A]" />
                  {feature}
                </div>
              ))}
            </div>
            <button className="btn-main mt-5 w-full rounded-full px-4 py-3 text-sm font-bold text-white">
              选择方案
            </button>
          </article>
        ))}
      </main>
    </div>
  )
}
