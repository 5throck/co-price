/** Route-level loading skeleton (streaming boundary). */
export default function AppLoading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" aria-busy="true">
      <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
    </div>
  );
}
