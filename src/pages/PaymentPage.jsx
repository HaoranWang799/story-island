import { useNavigate } from 'react-router-dom'
import { CreditCard, ShieldCheck } from 'lucide-react'
import HeaderBar from '../components/ui/HeaderBar'

export default function PaymentPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-app-bg text-[#243245]">
      <HeaderBar title="订单确认" subtitle="Checkout" onBack={() => navigate(-1)} />
      <main className="space-y-5 px-4 py-5">
        <section className="rounded-[30px] border border-white bg-white/85 p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#EAF8FF] text-[#3A8DFF]">
              <CreditCard size={28} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold">故事岛 Plus</h1>
              <p className="text-sm font-semibold text-[#7A8EA8]">安全故事生成与亲子共读记录</p>
            </div>
          </div>
        </section>
        <section className="rounded-[30px] border border-white bg-white/85 p-5">
          <div className="flex items-start gap-3 text-sm leading-6 text-[#425772]">
            <ShieldCheck size={20} className="mt-1 shrink-0 text-[#5BBE7A]" />
            支付信息仅用于完成订单，不会要求儿童填写真实身份、学校、电话或家庭隐私。
          </div>
        </section>
        <button className="btn-main w-full rounded-full px-4 py-3 text-sm font-bold text-white">
          确认
        </button>
      </main>
    </div>
  )
}
