# SupersedeAI Landing Page Design

## Goal

Build the first customer acquisition website for SupersedeAI before Netlify deployment.

The page is an advertising landing page, not a general company brochure. Its single conversion goal is:

> Get small and medium business owners to book a 30-minute AI workflow diagnosis.

## Audience

Primary audience:

- small and medium business owners
- general managers
- decision makers who care about labor cost, sales visibility, and operational efficiency

The page should speak directly to the boss. It should not feel like a developer tool page or a generic SaaS feature list.

## Core Positioning

SupersedeAI helps companies find business workflow nodes that AI can replace or assist.

Primary message:

> 你的企业，哪条流程最该先交给 AI？

Supporting pain message:

> 别再用人力复制粘贴。

Core promise:

> SupersedeAI 帮中小企业老板找到最浪费人工、最容易标准化、最适合先试点的业务流程，用 30 分钟看清 AI Workflow 的第一步。

## Visual Direction

Use Apple-inspired marketing structure:

- large centered hero headline
- strong whitespace
- alternating white, parchment, and near-black sections
- one primary interactive color: `#0066cc`
- SF/system font stack
- quiet top navigation
- pill-shaped primary CTAs
- no decorative gradients
- no neon AI visuals
- no heavy SaaS card clutter
- no shadows on UI chrome

The visual product is not a phone or app screenshot. The visual product is the diagnosis output:

- existing workflow problem analysis
- AI-replaceable node table
- human review points
- pilot roadmap

## Page Structure

### 1. Global Navigation

Minimal sticky navigation:

- SupersedeAI logo text
- AI Workflow
- 诊断内容
- 后续服务
- 预约

The `预约` action scrolls to the form.

### 2. Hero

Headline:

> 你的企业，哪条流程最该先交给 AI？

Subheadline:

> SupersedeAI 帮中小企业老板找到最浪费人工、最容易标准化、最适合先试点的业务流程，用 30 分钟看清 AI Workflow 的第一步。

Primary CTA:

> 预约 30 分钟诊断

Secondary microcopy:

> 不上大系统，不要求员工先改变全部工作方式。先看清一条最值得改的流程。

Hero visual:

A clean diagnosis-preview panel showing:

- 现有流程问题
- AI 可替代节点
- 人工审核点
- 试点路线图

### 3. Pain Section

Headline:

> 真正烧钱的，不是没有系统。是重复动作一直靠人做。

Content focus:

- salespeople manually organize leads
- customer follow-up relies on memory and chat history
- quotation explanations and sales reports are repeatedly copied and rewritten
- bosses keep asking for progress because process visibility is weak
- traditional systems often make employees fill more forms without removing repetitive work

### 4. Diagnosis Section

Headline:

> 一次诊断，先看清哪条流程值得改。

Diagnosis checks:

- 哪个岗位最重复
- 哪些动作可标准化
- 哪些节点适合 AI 辅助
- 哪些必须人工审核
- 需要哪些数据和样本
- 下一步是否值得做试点

This section should make the 30-minute diagnosis feel concrete and valuable.

### 5. Method Section

Headline:

> 不是上系统，是拆流程。

Method flow:

> 流程提取 → AI 可替代节点 → AI Workflow → 人工审核 → 试点路线图

Every step should be short and clear. The page should explain that AI is a workflow participant, not an uncontrolled autonomous worker.

### 6. Sales Use Case Section

Headline:

> 第一条建议从销售流程开始。

Sales workflow actions that can be AI-assisted:

- 客户线索整理
- 客户画像
- 意向评分
- 触达话术
- 回复分析
- 报价说明草稿
- 销售日报

Human-retained responsibilities:

- 最终报价
- 合同承诺
- 关键客户谈判
- 价格审批
- 重大风险判断

### 7. Follow-Up Services Section

Headline:

> 诊断之后，可以继续把方案做成可执行的试点。

Show follow-up services as static capability tiles:

- AI Workflow 蓝图
- AI Skill 模块设计
- 企业知识库与数据清单
- 个人/公司知识库建设
- RAG 检索增强生成方案
- MCP 工具接入与流程编排
- Agent 编排与岗位助理设计
- 7 天销售流程诊断方案
- 轻量 AI 工作流试点
- 未来 AI Sales Assistant Workbench

These terms should be visible enough to signal technical depth, but not dominate the page.

### 8. Booking Form

Headline:

> 预约 30 分钟 AI 流程诊断

Fields:

- 姓名
- 公司/行业
- 手机或微信
- 想优化的流程

All page CTAs scroll to this form.

Success message:

> 已收到。我们会尽快联系你，确认诊断时间。

Failure message:

> 提交失败，请稍后再试，或直接通过页面联系方式联系 SupersedeAI。

## Language Strategy

Use Chinese as the main language.

Use limited English brand and technical terms:

- SupersedeAI
- AI Workflow
- AI Sales Assistant
- RAG
- MCP
- Agent
- Serverless

The page should feel modern and technical while remaining readable to non-technical business owners.

## Technical Architecture

Create the website under:

```text
supersedeai-site/
```

Recommended stack:

- Vite
- React
- Tailwind CSS
- lucide-react
- Netlify Functions
- Resend or SMTP
- environment variables
- Netlify
- serverless
- static hosting

Frontend responsibilities:

- render the landing page
- implement responsive layout
- implement CTA scroll behavior
- render and validate the booking form
- show submit states
- send form data to the serverless endpoint

Serverless function responsibilities:

- accept POST form submissions
- validate required fields
- include a honeypot anti-spam field
- include a simple in-memory per-IP rate limiter suitable for first-version Netlify Functions
- send lead notification email
- return JSON success or error responses

The first version will not include:

- login
- database
- CRM
- admin dashboard
- payment
- multi-page routing
- customer filtering questionnaire
- downloadable lead magnet

## Deployment Preparation

Prepare for Netlify deployment but focus first on local completion.

Include:

- `netlify.toml`
- build command: `npm run build`
- publish directory: `dist`
- Netlify Functions directory
- documented environment variables:
  - `RESEND_API_KEY`
  - `LEAD_TO_EMAIL`
  - `LEAD_FROM_EMAIL`

Before actual deployment, the local project should support:

- local development
- production build
- form UI behavior
- serverless function source ready for Netlify

## Acceptance Criteria

- The project root `supersedeai-site` exists.
- The landing page is visually polished and Apple-inspired.
- The page has one clear conversion action: book a 30-minute diagnosis.
- The page is responsive on desktop and mobile.
- All CTA buttons navigate to the booking form.
- The booking form has exactly four user-facing fields.
- The form includes basic validation and success/failure states.
- The serverless function validates and prepares lead emails.
- Netlify deployment configuration is present.
- The page does not overpromise full automation or guaranteed revenue growth.
