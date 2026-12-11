import { useState } from 'react';
import { Layers } from 'lucide-react';
import { PORTFOLIO_ASSETS } from '../constants/portfolioAssets';
import type { PortfolioAssetKey } from '../types/portfolio';
import { cn } from '../lib/utils';

interface PortfolioImageProps {
  assetKey: PortfolioAssetKey;
  className?: string;
  priority?: boolean;
}

export function PortfolioImage({
  assetKey,
  className,
  priority = false,
}: PortfolioImageProps) {
  const asset = PORTFOLIO_ASSETS[assetKey];
  const [hasError, setHasError] = useState(false);

  const aspectClass =
    asset.width === 1000 && asset.height === 800 ? 'aspect-[5/4]' : 'aspect-[16/10]';

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={asset.alt}
        className={cn(
          aspectClass,
          'w-full flex flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-center',
          className
        )}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-brand)]">
          <Layers className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {asset.fallbackLabel}
          </p>
          <p className="text-xs text-[var(--text-muted)]">{asset.fallbackSublabel}</p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={asset.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={cn(aspectClass, 'w-full h-auto object-cover', className)}
    />
  );
}
