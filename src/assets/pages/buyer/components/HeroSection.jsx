import { Search, X, Sparkles, RefreshCw } from "lucide-react";

const HeroSection = ({
  searchQuery,
  onSearchChange,
  onClearSearch,
  aiSearchEnabled,
  isAiSearching,
  onAiSearch,
}) => {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white min-h-[420px] flex items-center">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[40%] -left-[10%] w-[70%] h-[80%] rounded-full bg-indigo-600/20 blur-[120px] animate-pulse" />
        <div className="absolute -bottom-[40%] -right-[10%] w-[70%] h-[80%] rounded-full bg-purple-600/20 blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 w-full">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
            Explore our <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Full Collection
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            Find exactly what you need with our AI-assisted catalog. Search by
            keywords or describe your intent in natural language.
          </p>

          {/* Search Bar */}
          <div className="mt-10 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <div className="flex min-h-[64px] flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/10 backdrop-blur-md px-4 py-2 shadow-2xl">
                <Search
                  className="h-5 w-5 shrink-0 text-white/60"
                  strokeWidth={2}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={onSearchChange}
                  placeholder="Search products or describe what you need…"
                  className="min-w-0 flex-1 border-0 bg-transparent py-2 text-base text-white placeholder:text-white/50 focus:outline-none focus:ring-0"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className="rounded-lg p-2 text-white/60 hover:bg-white/10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={onAiSearch}
                disabled={!searchQuery.trim() || isAiSearching}
                className="inline-flex min-h-[64px] shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-8 text-base font-bold text-slate-950 shadow-lg hover:bg-slate-50 transition-all active:scale-95 disabled:opacity-50"
              >
                {isAiSearching ? (
                  <RefreshCw className="h-5 w-5 animate-spin" />
                ) : (
                  <Sparkles className="h-5 w-5 text-indigo-600" />
                )}
                {isAiSearching ? "Searching…" : "Search"}
              </button>
            </div>

            {aiSearchEnabled ? (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-indigo-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI search enabled
                </span>
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-400 italic">
                Tip: Use natural language for intelligent filtering.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
