import { AlertTriangle, Check, CheckCircle2, Copy, Info, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/src/components/ui';

export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

interface FormSubmissionStateProps {
  status: SubmissionStatus;
  errorMessage?: string;
  draftText: string;
  onRetry: () => void;
  onResetForm: () => void;
}

export function FormSubmissionState({
  status,
  errorMessage,
  draftText,
  onRetry,
  onResetForm,
}: FormSubmissionStateProps) {
  const [copied, setCopied] = useState(false);

  if (status === 'idle' || status === 'submitting') return null;

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-[var(--radius-md)] border border-emerald-500/40 bg-emerald-950/25 p-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Inquiry submitted successfully
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">
              Your message was accepted by the configured Swarnim Inotecs inquiry service.
            </p>
            <Button variant="secondary" size="sm" className="mt-4" onClick={onResetForm}>
              Submit Another Inquiry
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div
        role="alert"
        className="rounded-[var(--radius-md)] border border-rose-500/40 bg-rose-950/25 p-6"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-base font-semibold text-white">
              Unable to send inquiry
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">
              {errorMessage ||
                'Your message could not be delivered right now. All details you entered remain preserved below.'}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                onClick={onRetry}
              >
                Retry Submission
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={
                  copied ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )
                }
                onClick={handleCopyDraft}
              >
                {copied ? 'Copied Draft' : 'Copy Inquiry Draft'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="rounded-[var(--radius-md)] border border-[var(--color-accent-gold)]/40 bg-[#1B160B]/70 p-6"
    >
      <div className="flex items-start gap-3">
        <Info
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent-gold)]"
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-base font-semibold text-white">
            Preview mode — no inquiry backend configured
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-white/80">
            Your form entries passed validation, but no live email or backend submission service is
            currently connected to this website preview. No data was transmitted or stored, and
            nothing was lost from the form below.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={
                copied ? (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )
              }
              onClick={handleCopyDraft}
            >
              {copied ? 'Inquiry Draft Copied' : 'Copy Inquiry Draft'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
