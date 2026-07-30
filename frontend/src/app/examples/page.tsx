export default function Examples() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
          Daily-Life Examples
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
          Concepts are easier to understand through real-life situations.
        </p>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 rounded-lg bg-white dark:bg-zinc-950 p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
              Concept
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300">
              Gravity
            </p>
          </div>

          <div className="flex-1 rounded-lg bg-white dark:bg-zinc-950 p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
              Example
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300">
              When you drop a ball, it falls to the ground because of gravity.
            </p>
          </div>
        </div>

        <button className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
          Try Another Example
        </button>
      </div>
    </div>
  );
}