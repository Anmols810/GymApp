import { useState } from 'react';
import SubscriberForm from '../components/SubscriberForm';
import { createSubscriber, getErrorMessage } from '../services/subscriberService';

export default function AddMember({ notify, onCreated }) {
  const [submitting, setSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);

  async function handleSubmit(values) {
    setSubmitting(true);
    try {
      await createSubscriber(values);
      notify('success', `${values.name} was registered.`);
      setFormKey((value) => value + 1);
      setSubmitting(false);
      onCreated();
    } catch (error) {
      notify('error', getErrorMessage(error));
      setSubmitting(false);
    }
  }

  return (
    <section className="form-layout">
      <div className="form-card">
        <SubscriberForm
          key={formKey}
          title="New member"
          intro="The database creates the ID. Send name, email, phone, and plan only."
          submitLabel="Register member"
          submitting={submitting}
          onSubmit={handleSubmit}
        />
      </div>
      <aside className="form-aside">
        <h2>Before you save</h2>
        <ul>
          <li>Every field is required.</li>
          <li>Use a real email address, such as name@example.com.</li>
          <li>Phone numbers are 10 to 15 digits, with no spaces.</li>
          <li>Plans are Basic, Standard, or Premium.</li>
        </ul>
      </aside>
    </section>
  );
}
