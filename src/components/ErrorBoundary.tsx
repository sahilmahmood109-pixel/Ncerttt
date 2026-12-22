import React from 'react';
import { signOut } from 'firebase/auth';
import { AlertTriangle, Check, CloudOff, Copy, RotateCcw } from 'lucide-react';
import { auth } from '../firebase';
import { formatErrorReportForCopy, reportClientError } from '../utils/errorMonitor';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
  copied: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '', copied: false };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info);
    reportClientError('ErrorBoundary', error, {
      componentStack: info?.componentStack?.slice(0, 800),
    });
  }

  private handleCopyDiagnostics = async () => {
    try {
      await navigator.clipboard.writeText(formatErrorReportForCopy(this.state.message));
      this.setState({ copied: true });
      setTimeout(() => this.setState({ copied: false }), 2500);
    } catch {
      // ignore clipboard failures
    }
  };

  private handleContinueLocalMode = async () => {
    try {
      await signOut(auth);
    } catch {
      // Ignore signOut errors if offline
    }
    this.setState({ hasError: false, message: '', copied: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const isQuota =
        this.state.message.toLowerCase().includes('quota exceeded') ||
        this.state.message.includes('resource-exhausted');

      return (
        <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#0A0A0B] text-zinc-900 dark:text-zinc-100 flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#131316] p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-5 h-5 shrink-0" />
              <h1 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {isQuota ? 'Cloud Sync Quota Reached' : 'Something went wrong'}
              </h1>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {isQuota
                ? 'The daily free-tier Firestore quota has been reached. Your quota resets tomorrow; you can reload or continue practicing locally.'
                : 'A sync or rendering error interrupted this view. Reloading usually resolves transient connection issues, or you can continue in local offline mode.'}
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-zinc-900 text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reload App</span>
              </button>
              <button
                onClick={() => void this.handleContinueLocalMode()}
                className="px-4 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CloudOff className="w-3.5 h-3.5" />
                <span>Continue in Local Mode</span>
              </button>
              <button
                onClick={() => void this.handleCopyDiagnostics()}
                className="px-3 py-2 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-[#1A1A1F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                {this.state.copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{this.state.copied ? 'Copied' : 'Copy Error'}</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
