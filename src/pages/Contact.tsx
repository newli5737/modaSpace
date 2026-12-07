import { FormEvent, useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (for example, name@domain.com).';
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject for your inquiry.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  return (
    <div className="bg-canvas py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
              Showroom Inquiries
            </p>
            <h1 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">Contact</h1>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Interested in commissioning an interactive 360° showroom experience or requesting
              sample specifications? Use the inquiry form to test the client contact workflow.
            </p>

            <div className="mt-8 border border-border bg-surface/60 p-6 text-sm text-ink/85">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-medium text-ink">Frontend Demonstration Notice</p>
                  <p className="mt-1.5 leading-relaxed text-muted">
                    This site is a frontend commercial demonstration. Submitting the form validates
                    your input locally and displays a preview confirmation—no email is sent unless a
                    backend or email service is connected.
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.12em] text-muted">
                    Demo contact: showroom@modaspace.example
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border border-border bg-canvas p-6 sm:p-8">
              {submitted ? (
                <div role="status" aria-live="polite" className="py-6">
                  <CheckCircle2 className="h-8 w-8 text-accent" aria-hidden="true" />
                  <h2 className="mt-4 font-serif text-3xl text-ink">
                    Inquiry Validated (Demo Preview)
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Thank you, <span className="font-medium text-ink">{values.name}</span>. Your
                    inquiry regarding <span className="font-medium text-ink">{values.subject}</span>{' '}
                    passed client-side validation. Because this is a static frontend demonstration,
                    no email was actually transmitted.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setValues(INITIAL_VALUES);
                      setSubmitted(false);
                    }}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center border border-dark-section bg-dark-section px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-canvas transition-colors hover:bg-accent hover:border-accent"
                  >
                    Submit Another Demo Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium uppercase tracking-[0.12em] text-ink">
                        Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className="mt-2 h-11 w-full border border-border bg-canvas px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                      />
                      {errors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-[0.12em] text-ink">
                        Email <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className="mt-2 h-11 w-full border border-border bg-canvas px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                      />
                      {errors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium uppercase tracking-[0.12em] text-ink">
                        Phone <span className="text-muted font-normal">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="mt-2 h-11 w-full border border-border bg-canvas px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-medium uppercase tracking-[0.12em] text-ink">
                        Subject <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={values.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                        className="mt-2 h-11 w-full border border-border bg-canvas px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                      />
                      {errors.subject && (
                        <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-red-700">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium uppercase tracking-[0.12em] text-ink">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className="mt-2 w-full border border-border bg-canvas p-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                    />
                    {errors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center bg-dark-section px-8 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-canvas transition-colors hover:bg-accent sm:w-auto"
                    >
                      Send Demo Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
