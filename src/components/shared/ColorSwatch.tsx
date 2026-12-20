import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import type { ColorToken } from '@/src/types/brand';
import { copyToClipboard } from '@/src/utils/clipboard';
import { cn } from '@/src/utils/cn';

interface ColorSwatchProps {
  token: ColorToken;
}

export function ColorSwatch({ token }: ColorSwatchProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(token.value);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  const isLightText = token.textSample === 'light';
  const isBorderSwatch = token.variable === '--color-border-subtle';

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${token.name} value ${token.value}`}
      className="group flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] text-left transition-[border-color,background-color] duration-[var(--duration-micro)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-hover)] cursor-pointer"
    >
      <div
        className="relative flex h-28 w-full items-end justify-between p-4"
        style={
          isBorderSwatch
            ? {
                backgroundColor: '#0B1421',
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }
            : { backgroundColor: `var(${token.variable})` }
        }
      >
        <span
          className={cn(
            'font-mono text-xs tabular-nums',
            isLightText ? 'text-[#F5F7FA]/90' : 'text-[#070B12]/90'
          )}
        >
          {token.value}
        </span>
        <span
          className={cn(
            'inline-flex h-7 w-7 items-center justify-center rounded-[var(--radius-xs)] transition-opacity',
            isLightText
              ? 'bg-[#070B12]/40 text-[#F5F7FA]'
              : 'bg-[#070B12]/12 text-[#070B12]',
            copied ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
          )}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-sm font-semibold text-[var(--color-text-primary)]">{token.name}</p>
          <p className="mt-1 font-mono text-xs text-[var(--color-accent-cyan)]">
            {token.variable}
          </p>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-muted)]">
          {copied ? 'Copied value to clipboard.' : token.usage}
        </p>
      </div>
    </button>
  );
}
