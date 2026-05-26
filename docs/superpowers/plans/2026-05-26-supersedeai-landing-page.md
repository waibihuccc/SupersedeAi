# SupersedeAI Landing Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a Netlify-ready SupersedeAI customer acquisition landing page with a serverless 30-minute diagnosis booking form.

**Architecture:** Create a `supersedeai-site/` Vite React app inside the current repository. The frontend is a static single-page landing page with Apple-inspired sections and a booking form; the backend is one Netlify Function that validates form submissions and sends lead emails through Resend.

**Tech Stack:** Vite, React, Tailwind CSS, lucide-react, Vitest, Testing Library, Netlify Functions, Resend, environment variables, Netlify static hosting, Git/GitHub.

---

## File Structure

Create and maintain these files:

- `supersedeai-site/package.json`: npm scripts and dependencies.
- `supersedeai-site/index.html`: Vite HTML entry.
- `supersedeai-site/vite.config.js`: Vite and Vitest config.
- `supersedeai-site/tailwind.config.js`: Tailwind content paths and SupersedeAI Apple-inspired tokens.
- `supersedeai-site/postcss.config.js`: Tailwind/PostCSS wiring.
- `supersedeai-site/netlify.toml`: Netlify build and functions configuration.
- `supersedeai-site/.env.example`: documented environment variables.
- `supersedeai-site/README.md`: local development, Netlify deployment, and GitHub remote instructions.
- `supersedeai-site/src/main.jsx`: React entry.
- `supersedeai-site/src/App.jsx`: landing page composition and CTA scroll behavior.
- `supersedeai-site/src/index.css`: Tailwind base plus global typography/body styles.
- `supersedeai-site/src/content/siteContent.js`: all marketing copy and section data.
- `supersedeai-site/src/components/Nav.jsx`: sticky minimal navigation.
- `supersedeai-site/src/components/Hero.jsx`: hero and diagnosis preview visual.
- `supersedeai-site/src/components/Section.jsx`: reusable section wrapper.
- `supersedeai-site/src/components/PainSection.jsx`: labor-cost pain narrative.
- `supersedeai-site/src/components/DiagnosisSection.jsx`: 30-minute diagnosis deliverables.
- `supersedeai-site/src/components/MethodSection.jsx`: workflow extraction method.
- `supersedeai-site/src/components/SalesUseCase.jsx`: sales workflow sample.
- `supersedeai-site/src/components/ServicesSection.jsx`: follow-up services with RAG/MCP/Agent terms.
- `supersedeai-site/src/components/BookingForm.jsx`: four-field lead form.
- `supersedeai-site/src/lib/submitLead.js`: frontend API client.
- `supersedeai-site/src/lib/validators.js`: shared frontend validation helpers.
- `supersedeai-site/src/lib/validators.test.js`: validation tests.
- `supersedeai-site/src/lib/submitLead.test.js`: API client tests.
- `supersedeai-site/netlify/functions/lead.js`: Netlify Function for form submissions.
- `supersedeai-site/netlify/functions/lead.test.js`: function tests.

## Task 1: Scaffold The Vite React App

**Files:**
- Create: `supersedeai-site/package.json`
- Create: `supersedeai-site/index.html`
- Create: `supersedeai-site/vite.config.js`
- Create: `supersedeai-site/tailwind.config.js`
- Create: `supersedeai-site/postcss.config.js`
- Create: `supersedeai-site/src/main.jsx`
- Create: `supersedeai-site/src/App.jsx`
- Create: `supersedeai-site/src/index.css`

- [ ] **Step 1: Create the project directory**

Run:

```bash
mkdir -p supersedeai-site/src
```

Expected: directory `supersedeai-site/src` exists.

- [ ] **Step 2: Create `package.json`**

Create `supersedeai-site/package.json`:

```json
{
  "name": "supersedeai-site",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "lint": "eslint ."
  },
  "dependencies": {
    "@vitejs/plugin-react": "^5.0.0",
    "lucide-react": "^0.468.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "resend": "^4.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.2",
    "autoprefixer": "^10.4.20",
    "eslint": "^9.17.0",
    "eslint-plugin-react": "^7.37.2",
    "eslint-plugin-react-hooks": "^5.1.0",
    "jsdom": "^25.0.1",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "vite": "^6.0.3",
    "vitest": "^2.1.8"
  }
}
```

- [ ] **Step 3: Install dependencies**

Run:

```bash
npm install
```

Expected: `node_modules/` and `package-lock.json` are created under `supersedeai-site/`.

- [ ] **Step 4: Create Vite HTML entry**

Create `supersedeai-site/index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="SupersedeAI 帮中小企业老板预约 30 分钟 AI 流程诊断，找到最适合先交给 AI 的业务流程。"
    />
    <title>SupersedeAI | 预约 30 分钟 AI 流程诊断</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 5: Create Vite config**

Create `supersedeai-site/vite.config.js`:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.js',
  },
});
```

- [ ] **Step 6: Create Tailwind config**

Create `supersedeai-site/tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        action: '#0066cc',
        ink: '#1d1d1f',
        parchment: '#f5f5f7',
        tile: '#272729',
        tile2: '#2a2a2c',
        hairline: '#e0e0e0',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        apple: '18px',
      },
      boxShadow: {
        product: 'rgba(0, 0, 0, 0.22) 3px 5px 30px 0',
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 7: Create PostCSS config**

Create `supersedeai-site/postcss.config.js`:

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

- [ ] **Step 8: Create React entry**

Create `supersedeai-site/src/main.jsx`:

```jsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

- [ ] **Step 9: Create temporary App**

Create `supersedeai-site/src/App.jsx`:

```jsx
export default function App() {
  return (
    <main className="min-h-screen bg-parchment text-ink">
      <section className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 text-sm font-medium text-neutral-500">SupersedeAI</p>
        <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl">
          你的企业，哪条流程最该先交给 AI？
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">
          预约 30 分钟 AI 流程诊断，先看清一条最值得改的流程。
        </p>
      </section>
    </main>
  );
}
```

- [ ] **Step 10: Create global CSS**

Create `supersedeai-site/src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color: #1d1d1f;
  background: #f5f5f7;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
}

button,
input,
textarea {
  font: inherit;
}
```

- [ ] **Step 11: Run the development server**

Run:

```bash
npm run dev
```

Expected: Vite starts and prints a local URL.

- [ ] **Step 12: Stop the development server and build**

Run:

```bash
npm run build
```

Expected: build completes and `supersedeai-site/dist/` is created.

- [ ] **Step 13: Commit scaffold**

Run:

```bash
git add supersedeai-site
git commit -m "feat: scaffold SupersedeAI landing page"
```

Expected: commit succeeds.

## Task 2: Add Content Data And Validation

**Files:**
- Create: `supersedeai-site/src/content/siteContent.js`
- Create: `supersedeai-site/src/lib/validators.js`
- Create: `supersedeai-site/src/lib/validators.test.js`
- Create: `supersedeai-site/src/test/setup.js`

- [ ] **Step 1: Create test setup**

Create `supersedeai-site/src/test/setup.js`:

```js
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 2: Create content data**

Create `supersedeai-site/src/content/siteContent.js`:

```js
export const navItems = [
  { label: 'AI Workflow', href: '#workflow' },
  { label: '诊断内容', href: '#diagnosis' },
  { label: '后续服务', href: '#services' },
  { label: '预约', href: '#booking' },
];

export const diagnosisPreview = [
  { label: '现有流程问题', value: '重复整理客户、追问进度、手写日报' },
  { label: 'AI 可替代节点', value: '线索整理、客户画像、话术草稿、日报汇总' },
  { label: '人工审核点', value: '最终报价、合同承诺、关键客户谈判' },
  { label: '试点路线图', value: '先选一条流程，7 天形成 Workflow 方案' },
];

export const painPoints = [
  '销售每天整理客户、补日报、写报价说明，时间被重复动作吃掉。',
  '老板想知道真实进度，只能反复追问销售和主管。',
  '传统系统经常只是让员工多填表，重复动作本身没有消失。',
];

export const diagnosisChecks = [
  '哪个岗位最重复',
  '哪些动作可标准化',
  '哪些节点适合 AI 辅助',
  '哪些必须人工审核',
  '需要哪些数据和样本',
  '下一步是否值得做试点',
];

export const methodSteps = [
  { title: '流程提取', text: '把微信、Excel、口头经验里的真实流程拆出来。' },
  { title: 'AI 可替代节点', text: '判断哪些动作能由 AI 辅助，哪些必须保留人工。' },
  { title: 'AI Workflow', text: '设计输入、处理、审核、输出和复盘路径。' },
  { title: '试点路线图', text: '明确先做哪一步、需要哪些材料、如何验收。' },
];

export const salesActions = [
  '客户线索整理',
  '客户画像',
  '意向评分',
  '触达话术',
  '回复分析',
  '报价说明草稿',
  '销售日报',
];

export const humanResponsibilities = [
  '最终报价',
  '合同承诺',
  '关键客户谈判',
  '价格审批',
  '重大风险判断',
];

export const serviceTiles = [
  'AI Workflow 蓝图',
  'AI Skill 模块设计',
  '企业知识库与数据清单',
  '个人/公司知识库建设',
  'RAG 检索增强生成方案',
  'MCP 工具接入与流程编排',
  'Agent 编排与岗位助理设计',
  '7 天销售流程诊断方案',
  '轻量 AI 工作流试点',
  '未来 AI Sales Assistant Workbench',
];
```

- [ ] **Step 3: Write validation tests**

Create `supersedeai-site/src/lib/validators.test.js`:

```js
import { describe, expect, it } from 'vitest';
import { validateLeadForm } from './validators';

describe('validateLeadForm', () => {
  it('returns valid data when all required fields are present', () => {
    const result = validateLeadForm({
      name: '王总',
      company: '设备销售公司',
      contact: '13800000000',
      workflow: '销售日报和报价说明',
      website: '',
    });

    expect(result.ok).toBe(true);
    expect(result.data).toEqual({
      name: '王总',
      company: '设备销售公司',
      contact: '13800000000',
      workflow: '销售日报和报价说明',
      website: '',
    });
  });

  it('requires all four user-facing fields', () => {
    const result = validateLeadForm({
      name: '',
      company: '',
      contact: '',
      workflow: '',
      website: '',
    });

    expect(result.ok).toBe(false);
    expect(result.errors).toEqual({
      name: '请填写姓名',
      company: '请填写公司或行业',
      contact: '请填写手机或微信',
      workflow: '请填写想优化的流程',
    });
  });

  it('rejects submissions with honeypot content', () => {
    const result = validateLeadForm({
      name: '王总',
      company: '设备销售公司',
      contact: '13800000000',
      workflow: '销售日报',
      website: 'spam.example',
    });

    expect(result.ok).toBe(false);
    expect(result.errors.form).toBe('提交失败，请稍后再试。');
  });
});
```

- [ ] **Step 4: Implement validation**

Create `supersedeai-site/src/lib/validators.js`:

```js
const fieldMessages = {
  name: '请填写姓名',
  company: '请填写公司或行业',
  contact: '请填写手机或微信',
  workflow: '请填写想优化的流程',
};

export function clean(value) {
  return String(value ?? '').trim();
}

export function validateLeadForm(rawValues) {
  const data = {
    name: clean(rawValues.name),
    company: clean(rawValues.company),
    contact: clean(rawValues.contact),
    workflow: clean(rawValues.workflow),
    website: clean(rawValues.website),
  };

  if (data.website) {
    return {
      ok: false,
      errors: {
        form: '提交失败，请稍后再试。',
      },
    };
  }

  const errors = {};
  for (const [field, message] of Object.entries(fieldMessages)) {
    if (!data[field]) {
      errors[field] = message;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data };
}
```

- [ ] **Step 5: Run validation tests**

Run:

```bash
npm test -- src/lib/validators.test.js
```

Expected: all validation tests pass.

- [ ] **Step 6: Commit content and validation**

Run:

```bash
git add supersedeai-site/src/content supersedeai-site/src/lib supersedeai-site/src/test
git commit -m "feat: add SupersedeAI content and lead validation"
```

Expected: commit succeeds.

## Task 3: Build The Landing Page Components

**Files:**
- Modify: `supersedeai-site/src/App.jsx`
- Create: `supersedeai-site/src/components/Nav.jsx`
- Create: `supersedeai-site/src/components/Hero.jsx`
- Create: `supersedeai-site/src/components/Section.jsx`
- Create: `supersedeai-site/src/components/PainSection.jsx`
- Create: `supersedeai-site/src/components/DiagnosisSection.jsx`
- Create: `supersedeai-site/src/components/MethodSection.jsx`
- Create: `supersedeai-site/src/components/SalesUseCase.jsx`
- Create: `supersedeai-site/src/components/ServicesSection.jsx`

- [ ] **Step 1: Create reusable Section component**

Create `supersedeai-site/src/components/Section.jsx`:

```jsx
export function Section({ id, eyebrow, title, children, dark = false, className = '' }) {
  return (
    <section
      id={id}
      className={[
        'px-6 py-20 sm:px-8 lg:px-10',
        dark ? 'bg-tile text-white' : 'bg-white text-ink',
        className,
      ].join(' ')}
    >
      <div className="mx-auto max-w-6xl">
        {eyebrow ? (
          <p className={dark ? 'text-sm text-neutral-300' : 'text-sm text-neutral-500'}>{eyebrow}</p>
        ) : null}
        {title ? (
          <h2 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
            {title}
          </h2>
        ) : null}
        <div className={title ? 'mt-10' : ''}>{children}</div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create navigation**

Create `supersedeai-site/src/components/Nav.jsx`:

```jsx
import { navItems } from '../content/siteContent';

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/92 text-white backdrop-blur-xl">
      <nav className="mx-auto flex h-11 max-w-6xl items-center justify-between px-5 text-xs">
        <a href="#top" className="font-semibold tracking-[-0.01em]">
          SupersedeAI
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-white/78 transition hover:text-white">
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#booking"
          className="rounded-full bg-action px-4 py-1.5 text-xs font-medium text-white transition active:scale-95"
        >
          预约
        </a>
      </nav>
    </header>
  );
}
```

- [ ] **Step 3: Create hero**

Create `supersedeai-site/src/components/Hero.jsx`:

```jsx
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
```

- [ ] **Step 4: Create remaining section components**

Create `supersedeai-site/src/components/PainSection.jsx`:

```jsx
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
```

Create `supersedeai-site/src/components/DiagnosisSection.jsx`:

```jsx
import { CheckCircle2 } from 'lucide-react';
import { diagnosisChecks } from '../content/siteContent';
import { Section } from './Section';

export function DiagnosisSection() {
  return (
    <Section id="diagnosis" dark eyebrow="30 分钟诊断" title="一次诊断，先看清哪条流程值得改。">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {diagnosisChecks.map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-apple bg-white/8 p-5">
            <CheckCircle2 className="text-[#2997ff]" size={22} />
            <span className="text-lg">{item}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
```

Create `supersedeai-site/src/components/MethodSection.jsx`:

```jsx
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
```

Create `supersedeai-site/src/components/SalesUseCase.jsx`:

```jsx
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
```

Create `supersedeai-site/src/components/ServicesSection.jsx`:

```jsx
import { serviceTiles } from '../content/siteContent';
import { Section } from './Section';

export function ServicesSection() {
  return (
    <Section id="services" dark eyebrow="诊断之后" title="可以继续把方案做成可执行的试点。">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {serviceTiles.map((item) => (
          <div key={item} className="rounded-2xl bg-white/8 p-4 text-sm leading-6 text-white">
            {item}
          </div>
        ))}
      </div>
    </Section>
  );
}
```

- [ ] **Step 5: Compose App**

Update `supersedeai-site/src/App.jsx`:

```jsx
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { PainSection } from './components/PainSection';
import { DiagnosisSection } from './components/DiagnosisSection';
import { MethodSection } from './components/MethodSection';
import { SalesUseCase } from './components/SalesUseCase';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  return (
    <div className="min-h-screen bg-parchment text-ink">
      <Nav />
      <main>
        <Hero />
        <PainSection />
        <DiagnosisSection />
        <MethodSection />
        <SalesUseCase />
        <ServicesSection />
      </main>
    </div>
  );
}
```

- [ ] **Step 6: Build and inspect**

Run:

```bash
npm run build
```

Expected: build completes without errors.

- [ ] **Step 7: Commit page sections**

Run:

```bash
git add supersedeai-site/src
git commit -m "feat: build SupersedeAI landing page sections"
```

Expected: commit succeeds.

## Task 4: Add Booking Form And Frontend API Client

**Files:**
- Create: `supersedeai-site/src/components/BookingForm.jsx`
- Create: `supersedeai-site/src/lib/submitLead.js`
- Create: `supersedeai-site/src/lib/submitLead.test.js`
- Modify: `supersedeai-site/src/App.jsx`

- [ ] **Step 1: Write API client tests**

Create `supersedeai-site/src/lib/submitLead.test.js`:

```js
import { afterEach, describe, expect, it, vi } from 'vitest';
import { submitLead } from './submitLead';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('submitLead', () => {
  it('posts lead data to the Netlify function', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });

    const result = await submitLead({
      name: '王总',
      company: '设备销售公司',
      contact: '13800000000',
      workflow: '销售日报',
      website: '',
    });

    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith('/.netlify/functions/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: '王总',
        company: '设备销售公司',
        contact: '13800000000',
        workflow: '销售日报',
        website: '',
      }),
    });
  });

  it('returns a readable error when the request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'Missing fields' }),
    });

    await expect(
      submitLead({
        name: '王总',
        company: '设备销售公司',
        contact: '13800000000',
        workflow: '销售日报',
        website: '',
      }),
    ).rejects.toThrow('Missing fields');
  });
});
```

- [ ] **Step 2: Implement API client**

Create `supersedeai-site/src/lib/submitLead.js`:

```js
export async function submitLead(values) {
  const response = await fetch('/.netlify/functions/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || '提交失败，请稍后再试。');
  }

  return payload;
}
```

- [ ] **Step 3: Create booking form**

Create `supersedeai-site/src/components/BookingForm.jsx`:

```jsx
import { useState } from 'react';
import { submitLead } from '../lib/submitLead';
import { validateLeadForm } from '../lib/validators';

const initialValues = {
  name: '',
  company: '',
  contact: '',
  workflow: '',
  website: '',
};

export function BookingForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');
    const validation = validateLeadForm(values);

    if (!validation.ok) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setStatus('submitting');

    try {
      await submitLead(validation.data);
      setStatus('success');
      setValues(initialValues);
      setMessage('已收到。我们会尽快联系你，确认诊断时间。');
    } catch (error) {
      setStatus('error');
      setMessage(error.message || '提交失败，请稍后再试，或直接通过页面联系方式联系 SupersedeAI。');
    }
  }

  return (
    <section id="booking" className="bg-parchment px-6 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1fr]">
        <div>
          <p className="text-sm text-neutral-500">Booking</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl">
            预约 30 分钟 AI 流程诊断
          </h2>
          <p className="mt-5 text-lg leading-8 text-neutral-700">
            只需要留下 4 项信息。我们会先确认你的业务背景，再安排一次 30 分钟流程诊断。
          </p>
        </div>
        <form onSubmit={handleSubmit} className="rounded-[28px] bg-white p-6 sm:p-8">
          <input
            className="hidden"
            tabIndex="-1"
            autoComplete="off"
            name="website"
            value={values.website}
            onChange={updateField}
          />
          <Field label="姓名" name="name" value={values.name} error={errors.name} onChange={updateField} />
          <Field label="公司/行业" name="company" value={values.company} error={errors.company} onChange={updateField} />
          <Field label="手机或微信" name="contact" value={values.contact} error={errors.contact} onChange={updateField} />
          <Field
            label="想优化的流程"
            name="workflow"
            value={values.workflow}
            error={errors.workflow}
            onChange={updateField}
            multiline
          />
          {errors.form ? <p className="mb-4 text-sm text-red-600">{errors.form}</p> : null}
          {message ? (
            <p className={status === 'success' ? 'mb-4 text-sm text-green-700' : 'mb-4 text-sm text-red-600'}>
              {message}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full rounded-full bg-action px-6 py-3 text-base text-white transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'submitting' ? '提交中...' : '提交预约'}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, name, value, error, onChange, multiline = false }) {
  const inputClass =
    'mt-2 w-full rounded-2xl border border-hairline bg-white px-4 py-3 text-base outline-none transition focus:border-action focus:ring-2 focus:ring-action/20';

  return (
    <label className="mb-5 block">
      <span className="text-sm font-medium text-neutral-700">{label}</span>
      {multiline ? (
        <textarea name={name} value={value} onChange={onChange} rows="4" className={inputClass} />
      ) : (
        <input name={name} value={value} onChange={onChange} className={inputClass} />
      )}
      {error ? <span className="mt-2 block text-sm text-red-600">{error}</span> : null}
    </label>
  );
}
```

- [ ] **Step 4: Add form to App**

Update `supersedeai-site/src/App.jsx`:

```jsx
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { PainSection } from './components/PainSection';
import { DiagnosisSection } from './components/DiagnosisSection';
import { MethodSection } from './components/MethodSection';
import { SalesUseCase } from './components/SalesUseCase';
import { ServicesSection } from './components/ServicesSection';
import { BookingForm } from './components/BookingForm';

export default function App() {
  return (
    <div className="min-h-screen bg-parchment text-ink">
      <Nav />
      <main>
        <Hero />
        <PainSection />
        <DiagnosisSection />
        <MethodSection />
        <SalesUseCase />
        <ServicesSection />
        <BookingForm />
      </main>
    </div>
  );
}
```

- [ ] **Step 5: Run frontend tests**

Run:

```bash
npm test -- src/lib/submitLead.test.js src/lib/validators.test.js
```

Expected: all tests pass.

- [ ] **Step 6: Run build**

Run:

```bash
npm run build
```

Expected: build completes without errors.

- [ ] **Step 7: Commit booking form**

Run:

```bash
git add supersedeai-site/src
git commit -m "feat: add diagnosis booking form"
```

Expected: commit succeeds.

## Task 5: Add Netlify Function For Lead Emails

**Files:**
- Create: `supersedeai-site/netlify/functions/lead.js`
- Create: `supersedeai-site/netlify/functions/lead.test.js`

- [ ] **Step 1: Write function tests**

Create `supersedeai-site/netlify/functions/lead.test.js`:

```js
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { handler, resetRateLimit } from './lead';

vi.mock('resend', () => {
  return {
    Resend: vi.fn().mockImplementation(() => ({
      emails: {
        send: vi.fn().mockResolvedValue({ data: { id: 'email_123' }, error: null }),
      },
    })),
  };
});

beforeEach(() => {
  resetRateLimit();
  process.env.RESEND_API_KEY = 'test-key';
  process.env.LEAD_TO_EMAIL = 'founder@example.com';
  process.env.LEAD_FROM_EMAIL = 'SupersedeAI <leads@example.com>';
});

describe('lead function', () => {
  it('rejects non-POST requests', async () => {
    const response = await handler({ httpMethod: 'GET' });
    expect(response.statusCode).toBe(405);
  });

  it('rejects missing required fields', async () => {
    const response = await handler({
      httpMethod: 'POST',
      headers: {},
      body: JSON.stringify({ name: '', company: '', contact: '', workflow: '', website: '' }),
    });

    expect(response.statusCode).toBe(400);
    expect(JSON.parse(response.body).error).toBe('Missing required fields');
  });

  it('accepts a valid lead', async () => {
    const response = await handler({
      httpMethod: 'POST',
      headers: { 'client-ip': '127.0.0.1' },
      body: JSON.stringify({
        name: '王总',
        company: '设备销售公司',
        contact: '13800000000',
        workflow: '销售日报',
        website: '',
      }),
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body)).toEqual({ ok: true });
  });
});
```

- [ ] **Step 2: Implement Netlify Function**

Create `supersedeai-site/netlify/functions/lead.js`:

```js
import { Resend } from 'resend';

const rateMap = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 5;

function json(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
    body: JSON.stringify(payload),
  };
}

function clean(value) {
  return String(value ?? '').trim();
}

function parseBody(body) {
  try {
    return JSON.parse(body || '{}');
  } catch {
    return {};
  }
}

function getIp(event) {
  return (
    event.headers?.['x-nf-client-connection-ip'] ||
    event.headers?.['client-ip'] ||
    event.headers?.['x-forwarded-for'] ||
    'unknown'
  );
}

function isRateLimited(ip) {
  const now = Date.now();
  const current = rateMap.get(ip) || [];
  const recent = current.filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  recent.push(now);
  rateMap.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

export function resetRateLimit() {
  rateMap.clear();
}

function validate(raw) {
  const data = {
    name: clean(raw.name),
    company: clean(raw.company),
    contact: clean(raw.contact),
    workflow: clean(raw.workflow),
    website: clean(raw.website),
  };

  if (data.website) {
    return { ok: false, reason: 'Spam rejected' };
  }

  if (!data.name || !data.company || !data.contact || !data.workflow) {
    return { ok: false, reason: 'Missing required fields' };
  }

  return { ok: true, data };
}

function renderEmail(data) {
  return `
SupersedeAI 新预约线索

姓名：${data.name}
公司/行业：${data.company}
手机或微信：${data.contact}
想优化的流程：${data.workflow}

请尽快联系对方，确认 30 分钟 AI 流程诊断时间。
`;
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  const ip = getIp(event);
  if (isRateLimited(ip)) {
    return json(429, { error: 'Too many requests' });
  }

  const validation = validate(parseBody(event.body));
  if (!validation.ok) {
    return json(400, { error: validation.reason });
  }

  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !LEAD_TO_EMAIL || !LEAD_FROM_EMAIL) {
    return json(500, { error: 'Lead email service is not configured' });
  }

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: LEAD_FROM_EMAIL,
    to: LEAD_TO_EMAIL,
    subject: `SupersedeAI 预约线索：${validation.data.company}`,
    text: renderEmail(validation.data),
  });

  if (error) {
    return json(502, { error: 'Lead email failed' });
  }

  return json(200, { ok: true });
}
```

- [ ] **Step 3: Run function tests**

Run:

```bash
npm test -- netlify/functions/lead.test.js
```

Expected: all function tests pass.

- [ ] **Step 4: Run full tests and build**

Run:

```bash
npm test
npm run build
```

Expected: tests and build pass.

- [ ] **Step 5: Commit serverless function**

Run:

```bash
git add supersedeai-site/netlify supersedeai-site/package.json supersedeai-site/package-lock.json
git commit -m "feat: add Netlify lead notification function"
```

Expected: commit succeeds.

## Task 6: Add Netlify And GitHub Readiness

**Files:**
- Create: `supersedeai-site/netlify.toml`
- Create: `supersedeai-site/.env.example`
- Create: `supersedeai-site/README.md`

- [ ] **Step 1: Create Netlify config**

Create `supersedeai-site/netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"
  functions = "netlify/functions"

[dev]
  command = "npm run dev"
  targetPort = 5173
  port = 8888
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

- [ ] **Step 2: Create environment example**

Create `supersedeai-site/.env.example`:

```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxx
LEAD_TO_EMAIL=founder@example.com
LEAD_FROM_EMAIL=SupersedeAI <leads@example.com>
```

- [ ] **Step 3: Create README**

Create `supersedeai-site/README.md`:

```md
# SupersedeAI Site

SupersedeAI customer acquisition landing page for booking a 30-minute AI workflow diagnosis.

## Tech Stack

- Vite
- React
- Tailwind CSS
- lucide-react
- Netlify Functions
- Resend
- environment variables
- Netlify
- serverless
- static hosting

## Local Development

Install dependencies:

```bash
npm install
```

Run the frontend:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

Build:

```bash
npm run build
```

## Netlify Environment Variables

Set these in Netlify before testing the live form:

```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxx
LEAD_TO_EMAIL=founder@example.com
LEAD_FROM_EMAIL=SupersedeAI <leads@example.com>
```

## Netlify Deployment

Use these settings:

- Base directory: `supersedeai-site`
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

## GitHub Remote Setup

This local repository can be pushed to GitHub after a remote repository exists.

Option A: create an empty repository on GitHub, then run from the project root:

```bash
git remote add origin git@github.com:<your-account>/SupersedeAI.git
git branch -M main
git push -u origin main
```

Option B: install and authenticate GitHub CLI, then run:

```bash
gh auth login
gh repo create SupersedeAI --private --source=. --remote=origin --push
```

Before pushing publicly, set Git identity:

```bash
git config user.name "cccchu"
git config user.email "your-github-email@example.com"
```
```

- [ ] **Step 4: Build after config docs**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 5: Commit Netlify and GitHub readiness files**

Run:

```bash
git add supersedeai-site/netlify.toml supersedeai-site/.env.example supersedeai-site/README.md
git commit -m "docs: add deployment and GitHub setup notes"
```

Expected: commit succeeds.

## Task 7: Browser QA And Final Verification

**Files:**
- Modify only files where QA reveals a concrete issue.

- [ ] **Step 1: Start local development server**

Run:

```bash
npm run dev
```

Expected: Vite prints a local URL such as `http://localhost:5173/`.

- [ ] **Step 2: Open desktop viewport in browser**

Use Browser to open:

```text
http://localhost:5173/
```

Expected:

- hero is visible above the fold
- CTA is visible
- diagnosis preview is not cramped
- navigation is readable
- no overlapping text

- [ ] **Step 3: Test mobile viewport**

Use Browser with a mobile-sized viewport.

Expected:

- nav remains usable
- headline wraps cleanly
- CTA remains tappable
- form fields fit screen width
- service tiles stack cleanly

- [ ] **Step 4: Test form validation**

In the browser, submit empty form.

Expected:

- four field-level errors appear
- no request is sent to the function

- [ ] **Step 5: Test successful frontend state with mocked function path**

Run function tests:

```bash
npm test -- netlify/functions/lead.test.js src/lib/submitLead.test.js src/lib/validators.test.js
```

Expected: all tests pass.

- [ ] **Step 6: Run production build**

Run:

```bash
npm run build
```

Expected: build passes.

- [ ] **Step 7: Check repository state**

Run from the project root:

```bash
git status --short
git log --oneline --decorate -5
git remote -v
```

Expected:

- only intentional changes are shown
- recent commits include the landing page work
- `git remote -v` is empty until a GitHub remote is added, or shows the configured GitHub remote after setup

- [ ] **Step 8: Commit QA fixes if needed**

If QA fixes were made, run:

```bash
git add supersedeai-site
git commit -m "fix: polish landing page QA issues"
```

Expected: commit succeeds if there were changes.

## Self-Review Notes

- Spec coverage: the plan covers static frontend, Apple-inspired design, one conversion action, four-field form, Netlify Function, Resend email, Netlify deployment readiness, and GitHub remote readiness.
- Scope check: login, database, CRM, payment, and admin dashboards are excluded.
- Type consistency: lead fields are consistently `name`, `company`, `contact`, `workflow`, and `website`.
- GitHub readiness: local commits are required throughout; remote setup is documented without assuming `gh` is installed.
