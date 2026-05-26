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
