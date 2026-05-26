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
