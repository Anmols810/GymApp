import { useState } from 'react';
import { ChevronDown, Loader2 } from 'lucide-react';

const PLANS = ['Basic', 'Standard', 'Premium'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[0-9]{10,15}$/;

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  plan: '',
};

function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();

  if (!name) {
    errors.name = 'Name is required.';
  }
  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = 'Enter a phone number using 10 to 15 digits.';
  }
  if (!values.plan) {
    errors.plan = 'Select a membership plan.';
  }

  return errors;
}

export default function SubscriberForm({
  initialValues,
  title,
  titleId,
  intro,
  submitLabel,
  submitting,
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState({
    ...EMPTY_FORM,
    ...initialValues,
  });
  const [errors, setErrors] = useState({});

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    onSubmit({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      plan: values.plan,
    });
  }

  const planOptions = PLANS.includes(values.plan) || !values.plan ? PLANS : [values.plan, ...PLANS];

  return (
    <form className="member-form" onSubmit={handleSubmit} noValidate>
      {title && <h2 id={titleId}>{title}</h2>}
      {intro && <p className="form-intro">{intro}</p>}

      <div className="field">
        <label htmlFor="member-name">
          Name <span className="req">*</span>
        </label>
        <input
          id="member-name"
          name="name"
          type="text"
          value={values.name}
          onChange={updateField}
          placeholder="Rahul Sharma"
          className={errors.name ? 'input-error' : undefined}
          aria-invalid={Boolean(errors.name)}
          disabled={submitting}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div className="field">
        <label htmlFor="member-email">
          Email <span className="req">*</span>
        </label>
        <input
          id="member-email"
          name="email"
          type="email"
          value={values.email}
          onChange={updateField}
          placeholder="rahul@example.com"
          className={errors.email ? 'input-error' : undefined}
          aria-invalid={Boolean(errors.email)}
          disabled={submitting}
        />
        {errors.email && <span className="field-error">{errors.email}</span>}
      </div>

      <div className="field">
        <label htmlFor="member-phone">
          Phone <span className="req">*</span>
        </label>
        <input
          id="member-phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          value={values.phone}
          onChange={updateField}
          placeholder="9876543210"
          className={errors.phone ? 'input-error' : undefined}
          aria-invalid={Boolean(errors.phone)}
          disabled={submitting}
        />
        {errors.phone && <span className="field-error">{errors.phone}</span>}
      </div>

      <div className="field">
        <label htmlFor="member-plan">
          Plan <span className="req">*</span>
        </label>
        <div className="select-wrap">
          <select
            id="member-plan"
            name="plan"
            value={values.plan}
            onChange={updateField}
            className={errors.plan ? 'input-error' : undefined}
            aria-invalid={Boolean(errors.plan)}
            disabled={submitting}
          >
            <option value="">Select a plan</option>
            {planOptions.map((plan) => (
              <option key={plan} value={plan}>
                {plan}
              </option>
            ))}
          </select>
          <ChevronDown size={16} />
        </div>
        {errors.plan && <span className="field-error">{errors.plan}</span>}
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn-ghost" onClick={onCancel} disabled={submitting}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary" disabled={submitting}>
          {submitting && <Loader2 className="spin" size={16} />}
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
