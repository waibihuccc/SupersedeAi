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
