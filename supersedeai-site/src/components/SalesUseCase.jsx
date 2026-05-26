import { humanResponsibilities, salesActions } from '../content/siteContent';
import { Section } from './Section';

export function SalesUseCase() {
  return (
    <Section eyebrow="第一条样板流程" title="第一条建议从销售流程开始。">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[28px] bg-parchment p-7">
          <h3 className="text-2xl font-semibold tracking-[-0.03em]">适合 AI 辅助的动作</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {salesActions.map((item) => (
              <span key={item} className="rounded-full bg-white px-4 py-2 text-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] bg-tile p-7 text-white">
          <h3 className="text-2xl font-semibold tracking-[-0.03em]">必须保留人工判断</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            {humanResponsibilities.map((item) => (
              <span key={item} className="rounded-full bg-white/10 px-4 py-2 text-sm">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
