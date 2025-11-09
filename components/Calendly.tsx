'use client';

import Script from 'next/script';
import { PropsWithChildren, useCallback } from 'react';

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

type CalendlyProps = PropsWithChildren<{
  url?: string;
  label?: string;
  className?: string;
}>;

export default function Calendly({
  children,
  url = 'https://calendly.com/dulfitech/entendamos-requisitos-y-objetivos',
  label = 'Schedule a Meeting',
  className = '',
}: CalendlyProps) {
  const handleClick = useCallback(() => {
    if (typeof window !== 'undefined' && window.Calendly) {
      window.Calendly.initPopupWidget({ url });
    }
    return false;
  }, [url]);

  return (
    <div className={className}>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        type="text/javascript"
        async
      />
      <link
        href="https://assets.calendly.com/assets/external/widget.css"
        rel="stylesheet"
      />

      {children ? (
        <div role="button" tabIndex={0} onClick={handleClick} onKeyDown={handleClick}>
          {children}
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
        >
          {label}
        </button>
      )}
    </div>
  );
}

