import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export interface ViewErrorBoundaryProps {
  children: React.ReactNode;
  viewName?: string;
  resetKey?: string | number;
  onError?: (error: Error, info: React.ErrorInfo) => void;
  onRetry?: () => void;
}

interface ViewErrorBoundaryState {
  hasError: boolean;
  retryCount: number;
}

export class ViewErrorBoundary extends React.Component<
  ViewErrorBoundaryProps,
  ViewErrorBoundaryState
> {
  constructor(props: ViewErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      retryCount: 0,
    };
  }

  static getDerivedStateFromError(): Partial<ViewErrorBoundaryState> {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    const label = this.props.viewName ? ` [${this.props.viewName}]` : '';
    console.error(`ViewErrorBoundary${label} caught:`, error, info);
    this.props.onError?.(error, info);
  }

  componentDidUpdate(prevProps: ViewErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  private handleRetry = () => {
    this.props.onRetry?.();
    this.setState((prev) => ({
      hasError: false,
      retryCount: prev.retryCount + 1,
    }));
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="w-full py-12 sm:py-16 flex items-center justify-center"
        >
          <div className="w-full max-w-md rounded-xl border border-zinc-200/90 dark:border-zinc-800/90 bg-white dark:bg-[#131316] p-6 sm:p-7 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-4.5 h-4.5" aria-hidden="true" />
              </div>
              <div className="space-y-1 min-w-0">
                <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  Kuch gadbad ho gayi, dobara try karein
                </h2>
                {this.props.viewName && (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    {this.props.viewName} mein ek unexpected error aaya hai. Neeche Retry dabayein ya sidebar se koi aur section kholein.
                  </p>
                )}
              </div>
            </div>

            <div className="pt-1 flex items-center gap-3">
              <button
                type="button"
                onClick={this.handleRetry}
                className="min-h-10 px-4 py-2 text-xs font-semibold rounded-lg bg-[#1E1B5E] text-white hover:bg-[#1E1B5E]/90 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:text-zinc-950 transition-colors inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#131316]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <React.Fragment key={this.state.retryCount}>
        {this.props.children}
      </React.Fragment>
    );
  }
}
