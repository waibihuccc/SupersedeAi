import { methodSteps } from '../content/siteContent';
import { Section } from './Section';

export function MethodSection() {
  return (
    <Section id="workflow" eyebrow="AI Workflow" title="不是上系统，是拆流程。" className="bg-parchment">
      <div className="grid gap-4 lg:grid-cols-4">
        {methodSteps.map((step, index) => (
          <article key={step.title} className="rounded-apple bg-white p-6">
            <p className="text-sm text-neutral-500">0{index + 1}</p>
            <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em]">{step.title}</h3>
            <p className="mt-3 leading-7 text-neutral-600">{step.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
