import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

const RELOAD_FLAG = "chunk-reload-attempted";

const isChunkLoadError = (error: unknown): boolean => {
  const message =
    error instanceof Error ? `${error.name} ${error.message}` : String(error);
  return /ChunkLoadError|dynamically imported module|Loading chunk|Failed to fetch|error loading/i.test(
    message
  );
};

// Catches render crashes (including lazy-route chunk load failures) and shows a
// recovery screen instead of a white page. A chunk failure usually means the tab
// holds an older deployment, so we reload once to fetch the fresh index.html.
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidMount() {
    sessionStorage.removeItem(RELOAD_FLAG);
  }

  componentDidCatch(error: unknown) {
    console.error("ErrorBoundary caught:", error);
    if (isChunkLoadError(error) && !sessionStorage.getItem(RELOAD_FLAG)) {
      sessionStorage.setItem(RELOAD_FLAG, "1");
      window.location.reload();
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div
        dir="rtl"
        className="min-h-[70vh] flex flex-col items-center justify-center gap-3 p-6 text-center"
      >
        <p className="text-lg font-bold text-foreground">حدث خطأ غير متوقع</p>
        <p className="text-sm text-muted-foreground max-w-xs">
          نعتذر، حدث خلل أثناء عرض الصفحة. يرجى تحديث الصفحة والمحاولة مرة أخرى.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="bg-primary text-primary-foreground text-sm font-bold px-6 py-2.5 rounded-xl active:scale-95 transition-transform"
        >
          تحديث الصفحة
        </button>
      </div>
    );
  }
}

export default ErrorBoundary;
