import { serviceTiles } from '../content/siteContent';
import { Section } from './Section';

export function ServicesSection() {
  return (
    <Section id="services" dark eyebrow="诊断之后" title="可以继续把方案做成可执行的试点。">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {serviceTiles.map((item) => (
          <div key={item} className="rounded-2xl bg-white/10 p-4 text-sm leading-6 text-white">
            {item}
          </div>
        ))}
      </div>
    </Section>
  );
}
