'use client';

import Image from 'next/image';
import Calendly from '@/components/Calendly';
import React, {
  ChangeEvent,
  FormEvent,
  useCallback,
  useMemo,
  useState,
} from 'react';
import PhoneInput from 'react-phone-number-input';

type FormData = {
  name: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
};

type ValidationErrors = Partial<Record<keyof FormData, string | null>>;

type TextInputFieldProps = {
  label: string;
  name: keyof FormData;
  type?: string;
  required?: boolean;
  error?: string | null;
  placeholder?: string;
  value: string;
  onValueChange: (field: keyof FormData, value: string) => void;
};

const TextInputField: React.FC<TextInputFieldProps> = ({
  label,
  name,
  type = 'text',
  required = false,
  error,
  placeholder,
  value,
  onValueChange,
}) => (
  <div className="flex flex-col gap-1">
    <label htmlFor={name} className="text-sm font-medium text-slate-800">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={(event) => onValueChange(name, event.target.value)}
      required={required}
      placeholder={placeholder}
      className={[
        'w-full rounded-lg border px-3 py-2 text-base font-medium text-slate-900 shadow-sm',
        'transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200',
        error ? 'border-red-500' : 'border-slate-300',
      ].join(' ')}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
);

const ArrowRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className="ml-2 h-5 w-5 transition-transform duration-150 group-hover:translate-x-1"
  >
    <path
      fillRule="evenodd"
      d="M10.21 14.77a.75.75 0 010-1.06L14.44 9.5H3.75a.75.75 0 010-1.5h10.69l-4.23-4.21a.75.75 0 011.06-1.06l5.5 5.5a.75.75 0 010 1.06l-5.5 5.5a.75.75 0 01-1.06 0z"
      clipRule="evenodd"
    />
  </svg>
);

type WelcomeScreenProps = {
  onNext: () => void;
};

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNext }) => (
  <div className="flex h-full flex-col text-slate-800">
    <header className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div className="flex flex-col items-center gap-3 rounded-2xl bg-white/80 px-4 py-3 shadow-sm backdrop-blur transition hover:shadow-md sm:items-end">
          <Image
            src="/images/web-summit-lisbon-2024.jpg"
            alt="Web Summit Lisbon 2024 logo"
            width={180}
            height={54}
            className="h-14 w-auto object-contain"
            priority
          />
          <p className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-sm font-semibold text-blue-700">
            Lisbon · Web Summit 2024
          </p>
        </div>
      </div>
      <div className="space-y-4 text-center sm:text-left">
        <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl sm:leading-tight">
          Welcome to Dulfitech
        </h1>

        <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
          Our mission is to walk alongside teams like yours, crafting technology
          that cares for your goals while unlocking efficiency, innovation, and
          growth.
        </p>
      </div>
    </header>
    <div className="mt-auto space-y-6">
      <div className="space-y-3">
        <button
          onClick={onNext}
          className="group flex w-full items-center justify-center rounded-full bg-gradient-to-r from-pink-600 to-blue-500 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          Start the conversation
          <ArrowRightIcon />
        </button>
        <p className="text-center text-xs text-slate-500">
          Takes less than two minutes.
        </p>
      </div>
    </div>
    <div className="inline-flex items-center rounded-2xl bg-white/80 px-4 py-3 shadow-sm backdrop-blur transition hover:shadow-md">
      <Image
        src="/images/dulfitech-logo.jpeg"
        alt="DulfiTech logo"
        width={200}
        height={60}
        className="mx-auto h-14 w-auto object-contain sm:mx-0"
        priority
      />
    </div>
  </div>
);

type FormScreenProps = {
  onSubmitSuccess: () => void;
};

const FormScreen: React.FC<FormScreenProps> = ({ onSubmitSuccess }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    interest: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {}
  );

  const handleFieldValueChange = useCallback(
    (field: keyof FormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));

      if (validationErrors[field]) {
        setValidationErrors((prev) => ({ ...prev, [field]: null }));
      }
    },
    [validationErrors]
  );

  const handleTextAreaChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    handleFieldValueChange('interest', event.target.value);
  };

  const handlePhoneChange = (value: string | undefined) => {
    handleFieldValueChange('phone', value ?? '');
  };

  const validateForm = () => {
    const errors: ValidationErrors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email address is invalid.';
    }

    if (!formData.company.trim()) {
      errors.company = 'Company name is required.';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://formspree.io/f/xwpaeaqr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Form submission failed.');
      }

      onSubmitSuccess();
    } catch (submissionError) {
      const message =
        submissionError instanceof Error
          ? submissionError.message
          : 'Something went wrong. Please try again.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-full">
      <div className="mb-6 space-y-2 text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-500">
          Step 2 · Share your details
        </p>
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Let’s plan our Web Summit meetup
        </h2>
        <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
          Tell us how we can reach you and what topics matter most. We’ll
          prepare a personalised agenda to make the most of our time together.
        </p>
      </div>
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextInputField
            label="Name"
            name="name"
            required
            error={validationErrors.name}
            value={formData.name}
            onValueChange={handleFieldValueChange}
          />
          <TextInputField
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onValueChange={handleFieldValueChange}
          />
        </div>

        <TextInputField
          label="Company Name"
          name="company"
          required
          error={validationErrors.company}
          value={formData.company}
          onValueChange={handleFieldValueChange}
        />
        <TextInputField
          label="Email"
          name="email"
          type="email"
          required
          error={validationErrors.email}
          value={formData.email}
          onValueChange={handleFieldValueChange}
        />

        <div className="flex flex-col gap-1">
          <label htmlFor="phone" className="text-sm font-medium text-slate-800">
            Phone Number
          </label>
          <PhoneInput
            international
            countryCallingCodeEditable={false}
            defaultCountry="US"
            value={formData.phone}
            onChange={handlePhoneChange}
            id="phone"
            name="phone"
            className={`phone-input ${
              validationErrors.phone ? 'has-error' : ''
            }`}
            placeholder="+1 555 123 4567"
          />
          {validationErrors.phone && (
            <p className="text-xs text-red-500">{validationErrors.phone}</p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="interest"
            className="text-sm font-medium text-slate-800"
          >
            What interested you about us?
          </label>
          <textarea
            id="interest"
            name="interest"
            rows={4}
            value={formData.interest}
            onChange={handleTextAreaChange}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-base font-medium text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <p className="text-xs text-slate-500">
          We respect your time—your details help us tailor the right follow-up.
        </p>

        {error && (
          <p className="rounded-md border border-red-100 bg-red-50 px-4 py-2 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-pink-600 px-6 py-3 font-semibold text-white shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

const SuccessScreen = () => (
  <div className="flex h-full flex-col items-center justify-center text-center text-slate-800">
    <div className="mb-6 rounded-full bg-gradient-to-br from-green-50 to-white p-6 shadow-lg ring-1 ring-green-100">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="h-16 w-16 text-green-500"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </div>
    <h1 className="mb-4 text-3xl font-bold text-slate-900">Thank you!</h1>
    <p className="text-lg text-slate-600">
      Your message has been sent. We will contact you shortly.
    </p>
    <p className="mt-4 max-w-sm text-sm text-slate-500">
      In the meantime, explore our latest case studies and schedule a quick call
      to secure a Web Summit meeting slot.
    </p>
    <p className="mt-4 text-sm font-medium text-slate-600">
      Ready for the next step? Reserve a time that works for you.
    </p>
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <Calendly className="w-full sm:w-auto" />
      <a
        href="mailto:info@dulfitech.com"
        className="inline-flex items-center justify-center rounded-full border border-blue-200 px-5 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
      >
        Email us directly
      </a>
      <a
        href="https://wa.me/+34642948995"
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow hover:bg-blue-700"
      >
        Message on WhatsApp
      </a>
    </div>
  </div>
);

export default function Home() {
  const [page, setPage] = useState<'welcome' | 'form' | 'success'>('welcome');
  const steps = useMemo(
    () => [
      { key: 'welcome', label: 'Intro' },
      { key: 'form', label: 'Contact' },
      { key: 'success', label: 'Confirmation' },
    ],
    []
  );

  const currentIndex = steps.findIndex((step) => step.key === page);

  const renderPage = () => {
    switch (page) {
      case 'welcome':
        return <WelcomeScreen onNext={() => setPage('form')} />;
      case 'form':
        return <FormScreen onSubmitSuccess={() => setPage('success')} />;
      case 'success':
        return <SuccessScreen />;
      default:
        return <WelcomeScreen onNext={() => setPage('form')} />;
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-sky-100 via-white to-pink-100 px-4 py-10 sm:px-8">
      <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-blue-200/40 to-transparent blur-3xl" />
      <div className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white/95 shadow-2xl ring-1 ring-white/70 backdrop-blur">
        <div className="flex flex-col gap-6 p-6 sm:p-10">
          <nav
            aria-label="Progress"
            className="flex items-center justify-center gap-3 sm:justify-start"
          >
            {steps.map((step, index) => {
              const isActive = index === currentIndex;
              const isCompleted = index < currentIndex;
              return (
                <div
                  key={step.key}
                  className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wide ${
                    isActive
                      ? 'text-blue-600'
                      : isCompleted
                      ? 'text-green-600'
                      : 'text-slate-300'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full border text-[0.7rem] ${
                      isActive
                        ? 'border-blue-500 bg-blue-50 text-blue-600'
                        : isCompleted
                        ? 'border-green-500 bg-green-50 text-green-600'
                        : 'border-slate-200 bg-slate-100 text-slate-400'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="hidden sm:inline">{step.label}</span>
                  {index < steps.length - 1 && (
                    <span className="hidden h-px w-12 bg-slate-200 sm:block" />
                  )}
                </div>
              );
            })}
          </nav>
          <main>{renderPage()}</main>
        </div>
      </div>
    </div>
  );
}
