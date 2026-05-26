import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the SupersedeAI landing page story', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: '你的企业，哪条流程最该先交给 AI？' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /预约 30 分钟诊断/ })).toHaveAttribute('href', '#booking');
    expect(screen.getByText('真正烧钱的，不是没有系统。是重复动作一直靠人做。')).toBeInTheDocument();
    expect(screen.getByText('RAG 检索增强生成方案')).toBeInTheDocument();
    expect(screen.getByText('MCP 工具接入与流程编排')).toBeInTheDocument();
  });
});
