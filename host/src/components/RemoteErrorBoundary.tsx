import React, { Component, ErrorInfo, ReactNode } from 'react';
import { FiAlertOctagon, FiRefreshCw } from 'react-icons/fi';

interface Props {
  children: ReactNode;
  moduleName?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class RemoteErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`[Aether MFE Error] Module ${this.props.moduleName || 'Unknown'} failed:`, error, errorInfo);
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-[calc(100vh-100px)] flex flex-col items-center justify-center p-8 font-mono">
          <div className="max-w-md w-full bg-[#0D1117]/90 border border-[#FF3D00]/50 rounded p-6 shadow-[0_0_30px_rgba(255,61,0,0.2)] flex flex-col items-center text-center space-y-4 backdrop-blur-md">
            <div className="w-12 h-12 rounded-full bg-[#FF3D00]/20 border border-[#FF3D00] flex items-center justify-center text-[#FF3D00] text-2xl animate-pulse">
              <FiAlertOctagon />
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-[#E6EDF3] tracking-wide">
                MODULE OFFLINE
              </h3>
              <p className="text-xs text-[#FF3D00] font-mono uppercase tracking-widest">
                [{this.props.moduleName || 'REMOTE MODULE'} DISCONNECTED]
              </p>
            </div>

            <p className="text-xs text-[#8B949E] leading-relaxed">
              Unable to establish neural link with remote micro-frontend. Verify remote service status or port configuration.
            </p>

            {this.state.error && (
              <div className="w-full bg-[#05070A] p-2.5 rounded border border-[#FF3D00]/30 text-left font-mono text-[10px] text-[#FF3D00]/80 overflow-x-auto">
                {this.state.error.message}
              </div>
            )}

            <button
              onClick={this.handleRetry}
              className="mt-2 flex items-center space-x-2 bg-[#FF3D00]/20 hover:bg-[#FF3D00]/30 border border-[#FF3D00] text-[#E6EDF3] text-xs font-bold px-4 py-2 rounded transition-all shadow-[0_0_15px_rgba(255,61,0,0.3)]"
            >
              <FiRefreshCw className="animate-spin" />
              <span>RE-ESTABLISH LINK</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
