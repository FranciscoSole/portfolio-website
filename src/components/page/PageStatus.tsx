import type { Copy } from '../../i18n/messages';
import { PortfolioSkeleton } from './PortfolioSkeleton';

interface PageStatusProps {
  loading: boolean;
  error: boolean;
  retry: () => void;
  copy: Copy;
}

export function PageStatus({ loading, error, retry, copy }: PageStatusProps) {
  if (error) {
    return (
      <div role="alert" className="offline">
        {copy.error}{' '}
        <button type="button" onClick={() => retry()}>
          {copy.retry}
        </button>
      </div>
    );
  }
  if (!loading) return null;
  return (
    <>
      <span className="sr-only" role="status">{copy.loading}</span>
      <PortfolioSkeleton />
    </>
  );
}
