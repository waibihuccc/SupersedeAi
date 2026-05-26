import { CheckCircle2 } from 'lucide-react';
import { diagnosisChecks } from '../content/siteContent';
import { Section } from './Section';

export function DiagnosisSection() {
  return (
    <Section id="diagnosis" dark eyebrow="30 分钟诊断" title="一次诊断，先看清哪条流程值得改。">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {diagnosisChecks.map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-apple bg-white/10 p-5">
            <CheckCircle2 className="text-[#2997ff]" size={22} />
            <span className="text-lg">{item}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
