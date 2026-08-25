"use client";

/**
 * Route-level error boundary — a thrown error in any sibling segment shows
 * this instead of blanking the whole tree (App Router best practice).
 */
export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 p-8">
      <h2 className="text-lg font-semibold text-white">Something went wrong</h2>
      <p className="text-sm text-gray-400 max-w-md text-center">
        An unexpected error occurred while rendering this section. You can retry —
        if the problem persists, the details below help support diagnose it.
      </p>
      {error.digest && (
        <code className="text-xs text-gray-600">digest: {error.digest}</code>
      )}
      <button
        type="button"
        onClick={reset}
        className="px-4 py-2 text-sm rounded-md bg-blue-600/70 hover:bg-blue-600 text-white"
      >
        Try again
      </button>
    </div>
  );
}
