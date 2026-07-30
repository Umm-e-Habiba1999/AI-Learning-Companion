export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
            Your Personalized Learning Journey Starts Here
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 max-w-2xl mx-auto">
            Welcome to AI Learning Companion – where complex concepts become simple 
            through friendly, personalized guidance designed just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/login"
              className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Start Learning
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition-colors hover:bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700 hover:dark:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-zinc-50 dark:bg-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-zinc-900 dark:text-zinc-50 mb-12">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-zinc-950 rounded-lg p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                AI Teacher
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Learn with simple explanations like a real teacher.
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-950 rounded-lg p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                Interactive Quizzes
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Practice concepts through engaging quizzes.
              </p>
            </div>
            <div className="bg-white dark:bg-zinc-950 rounded-lg p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
                Progress Tracking
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                Track your learning journey step by step.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 text-center bg-white dark:bg-zinc-950">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
            Sign in to continue your personalized learning journey.
          </p>
          <a
            href="/login"
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-8 py-3 text-lg font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Start Learning
          </a>
        </div>
      </section>
    </div>
  );
}