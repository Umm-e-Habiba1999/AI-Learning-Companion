export default function Progress() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
          Learning Progress
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
          Track your learning journey and stay motivated.
        </p>

        <div className="rounded-lg bg-white dark:bg-zinc-950 p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            Progress Summary
          </h2>

          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Progress</span>
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">45%</span>
            </div>
            <div className="w-full rounded-full bg-zinc-200 dark:bg-zinc-700 h-2">
              <div className="rounded-full bg-indigo-600 h-2 w-[45%]"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800 p-4">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Topics Completed</p>
              <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">3</p>
            </div>
            <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800 p-4">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Current Goal</p>
              <p className="text-base font-medium text-zinc-900 dark:text-zinc-50">Complete the next lesson.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}