import { ArrowRight } from 'lucide-react';
import { diagnosisPreview } from '../content/siteContent';

export function Hero() {
  return (
    <section id="top" className="bg-parchment px-6 pb-20 pt-24 sm:px-8 lg:px-10">
      <div className="mx-auto grid min-h-[calc(100vh-44px)] max-w-6xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <p className="text-sm font-medium text-neutral-500">SupersedeAI · AI Workflow Diagnosis</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            你的企业，哪条流程最该先交给 AI？
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-neutral-700 lg:mx-0">
            SupersedeAI 帮中小企业老板找到最浪费人工、最容易标准化、最适合先试点的业务流程，用 30 分钟看清 AI Workflow 的第一步。
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-full bg-action px-6 py-3 text-base text-white transition active:scale-95"
            >
              预约 30 分钟诊断
              <ArrowRight size={18} />
            </a>
            <span className="text-sm text-neutral-500">不上大系统，先看清一条流程。</span>
          </div>
        </div>
        <div className="rounded-[28px] border border-hairline bg-white p-5 shadow-product">
          <div className="rounded-apple bg-parchment p-5">
            <p className="text-sm text-neutral-500">诊断输出预览</p>
            <div className="mt-5 space-y-3">
              {diagnosisPreview.map((item) => (
                <div key={item.label} className="rounded-2xl bg-white p-4">
                  <p className="text-sm font-semibold">{item.label}</p>
                  <p className="mt-1 text-sm leading-6 text-neutral-600">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
