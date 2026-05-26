import { painPoints } from '../content/siteContent';
import { Section } from './Section';

export function PainSection() {
  return (
    <Section
      id="pain"
      eyebrow="老板真正关心的问题"
      title="真正烧钱的，不是没有系统。是重复动作一直靠人做。"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {painPoints.map((point) => (
          <article key={point} className="rounded-apple border border-hairline bg-parchment p-6 text-lg leading-8">
            {point}
          </article>
        ))}
      </div>
    </Section>
  );
}
