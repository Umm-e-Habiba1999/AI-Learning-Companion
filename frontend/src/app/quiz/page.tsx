export default function Quiz() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-3xl mx-auto px-4 py-8 w-full">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
          Interactive Quiz
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
          Quizzes help verify your understanding of each concept.
        </p>

        <div className="rounded-lg bg-white dark:bg-zinc-950 p-6 shadow-sm border border-zinc-200 dark:border-zinc-800 mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            Question
          </h2>
          <p className="text-zinc-700 dark:text-zinc-300 mb-4">
            Why do objects fall to the ground?
          </p>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="quiz-option"
                className="h-4 w-4 text-indigo-600 border-zinc-300 focus:ring-indigo-500 dark:border-zinc-700"
              />
              <span className="text-sm text-zinc-700 dark:text-zinc-300">Because of gravity</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="quiz-option"
                className="h-4 w-4 text-indigo-600 border-zinc-300 focus:ring-indigo-500 dark:border-zinc-700"
              />
              <span className="text-sm text-zinc-700 dark:text-zinc-300">Because of air</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="quiz-option"
                className="h-4 w-4 text-indigo-600 border-zinc-300 focus:ring-indigo-500 dark:border-zinc-700"
              />
              <span className="text-sm text-zinc-700 dark:text-zinc-300">Because of sunlight</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="quiz-option"
                className="h-4 w-4 text-indigo-600 border-zinc-300 focus:ring-indigo-500 dark:border-zinc-700"
              />
              <span className="text-sm text-zinc-700 dark:text-zinc-300">Because of wind</span>
            </label>
          </div>
        </div>

        <button className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-6 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
          Check Answer
        </button>
      </div>
    </div>
  );
}