"use client";
import React, { Component, ErrorInfo, ReactNode } from "react";

/**
 * Enhanced ErrorBoundary component that supports custom fallback UI and error handling
 *
 * @example
 * // With custom fallback component
 * <ErrorBoundary
 *   fallback={({ error, resetError }) => (
 *     <div>
 *       <h1>Something went wrong</h1>
 *       <button onClick={resetError}>Try Again</button>
 *     </div>
 *   )}
 * >
 *   <MyComponent />
 * </ErrorBoundary>
 *
 * @example
 * // With error callback only
 * <ErrorBoundary
 *   onError={(error, errorInfo) => {
 *     console.error('Error caught:', error);
 *     // Send to error reporting service
 *   }}
 * >
 *   <MyComponent />
 * </ErrorBoundary>
 */
interface BaseProps {
  children?: ReactNode;
}

interface FallbackProps extends BaseProps {
  fallback: React.ComponentType<{ error?: Error; resetError: () => void }>;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface OnErrorProps extends BaseProps {
  fallback?: React.ComponentType<{ error?: Error; resetError: () => void }>;
  onError: (error: Error, errorInfo: ErrorInfo) => void;
}

type Props = FallbackProps | OnErrorProps;

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Error Boundary error:", error, errorInfo);

    // Call onError callback if provided
    if ("onError" in this.props && this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  private resetError = () => {
    this.setState({ hasError: false, error: undefined });
  };

  public render() {
    if (this.state.hasError) {
      // Use fallback component if provided
      if ("fallback" in this.props && this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return (
          <FallbackComponent
            error={this.state.error}
            resetError={this.resetError}
          />
        );
      }
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
