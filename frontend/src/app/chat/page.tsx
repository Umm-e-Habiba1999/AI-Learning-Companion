export default function Chat() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-3xl mx-auto flex flex-col h-full px-4 py-8 w-full">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
          AI Teacher
        </h1>

        <div className="rounded-lg bg-white dark:bg-zinc-950 p-4 mb-4 shadow-sm border border-zinc-200 dark:border-zinc-800">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Welcome! I&apos;m your AI Teacher. Ask me anything about your learning topics.
          </p>
        </div>

        <div className="flex-1 space-y-4 mb-4">
          <div className="flex">
            <div className="max-w-[80%] rounded-lg bg-zinc-100 dark:bg-zinc-800 p-3">
              <p className="text-sm text-zinc-700 dark:text-zinc-300">
                Hello! What would you like to learn today?
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <div className="max-w-[80%] rounded-lg bg-indigo-600 p-3">
              <p className="text-sm text-white">
                I want to understand variables.
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 placeholder:text-zinc-400 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 sm:text-sm"
          />
          <button className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}