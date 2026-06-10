import { contactInfo } from '../../data/content';
import './Contact.css';

// Form disabled until post-launch (spam protection + backend). Re-enable Contact form block below.
/*
import { useState } from 'react';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  message: '',
};
*/

function Contact() {
  /*
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };
  */

  return (
    <section className="contact" id="contact-us">
      <div className="container contact__grid">
        <div className="contact__visual">
          <img src="/images/Lets-connect.png" alt="" width="961" height="830" />
        </div>

        <div className="contact__form-wrap" id="contact-form">
          <h2 className="section-heading contact__heading">
            Let&apos;s <span className="highlight">Connect</span>
          </h2>
          <p className="contact__intro">We will be in contact as soon as possible with next steps.</p>

          <p className="contact__unavailable">
            Our online contact form will be available soon. In the meantime, please reach us at{' '}
            <a href={contactInfo.phoneHref}>{contactInfo.phone}</a> or{' '}
            <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>.
          </p>

          {/*
          {submitted ? (
            <p className="contact__success" role="status">
              Thank you for your message. We will be in touch shortly.
            </p>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>
              <p className="contact__required-note">
                &quot;<span aria-hidden="true">*</span>&quot; indicates required fields
              </p>

              <fieldset className="contact__fieldset">
                <legend>
                  Name<span className="contact__required">*</span>
                </legend>
                <div className="contact__name-row">
                  <label>
                    <span className="contact__label">First</span>
                    <input
                      type="text"
                      name="firstName"
                      value={form.firstName}
                      onChange={updateField('firstName')}
                      autoComplete="given-name"
                      required
                    />
                  </label>
                  <label>
                    <span className="contact__label">Last</span>
                    <input
                      type="text"
                      name="lastName"
                      value={form.lastName}
                      onChange={updateField('lastName')}
                      autoComplete="family-name"
                      required
                    />
                  </label>
                </div>
              </fieldset>

              <div className="contact__row">
                <label className="contact__field">
                  <span className="contact__field-label">
                    Email<span className="contact__required">*</span>
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={updateField('email')}
                    required
                  />
                </label>
                <label className="contact__field">
                  <span className="contact__field-label">
                    Phone<span className="contact__required">*</span>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={updateField('phone')}
                    required
                  />
                </label>
              </div>

              <label className="contact__field contact__field--full">
                <span className="contact__field-label">
                  Message<span className="contact__required">*</span>
                </span>
                <span className="contact__hint">
                  Please let us know what&apos;s on your mind. Have a question for us? Ask away.
                </span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateField('message')}
                  rows={8}
                  maxLength={300}
                  required
                />
                <span className="contact__counter">{form.message.length} of 300 max characters</span>
              </label>

              <button type="submit" className="btn-primary contact__submit">
                Submit
              </button>
            </form>
          )}
          */}
        </div>
      </div>
    </section>
  );
}

export default Contact;
