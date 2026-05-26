import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { BookingForm } from './BookingForm';

vi.mock('../lib/submitLead', () => ({
  submitLead: vi.fn().mockResolvedValue({ ok: true }),
}));

describe('BookingForm', () => {
  it('validates empty fields before submitting', async () => {
    const user = userEvent.setup();
    render(<BookingForm />);

    await user.click(screen.getByRole('button', { name: '提交预约' }));

    expect(screen.getByText('请填写姓名')).toBeInTheDocument();
    expect(screen.getByText('请填写公司或行业')).toBeInTheDocument();
    expect(screen.getByText('请填写手机或微信')).toBeInTheDocument();
    expect(screen.getByText('请填写想优化的流程')).toBeInTheDocument();
  });

  it('submits a valid booking and shows success message', async () => {
    const user = userEvent.setup();
    render(<BookingForm />);

    await user.type(screen.getByLabelText('姓名'), '王总');
    await user.type(screen.getByLabelText('公司/行业'), '设备销售公司');
    await user.type(screen.getByLabelText('手机或微信'), '13800000000');
    await user.type(screen.getByLabelText('想优化的流程'), '销售日报和报价说明');
    await user.click(screen.getByRole('button', { name: '提交预约' }));

    expect(await screen.findByText('已收到。我们会尽快联系你，确认诊断时间。')).toBeInTheDocument();
  });
});
