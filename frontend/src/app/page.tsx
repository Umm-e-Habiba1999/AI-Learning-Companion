export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-text-primary">
      <section className="py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="mb-6 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 14l9-5-9-5-9 5 9 5z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 14l9-5-9-5-9 5 9 5z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 14v10a2 2 0 002 2h6l-2-4h-2a2 2 0 010-4h2a2 2 0 000-4h-2a2 2 0 01-2-2V9a2 2 0 012-2h2a2 2 0 012 2v1"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-text-primary dark:text-zinc-50 mb-6">
            Your Personalized Learning Journey Starts Here
          </h1>
          <p className="text-lg text-text-secondary dark:text-zinc-400 mb-10 max-w-2xl mx-auto">
            Welcome to AI Learning Companion – where complex concepts become simple
            through friendly, personalized guidance designed just for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/login"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:translate-y-[-1px] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Start Learning
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-surface px-6 py-3 text-sm font-semibold text-text-primary shadow-sm transition-all duration-200 hover:translate-y-[-1px] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Explore Features
            </a>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-4 bg-surface-secondary">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-text-primary dark:text-zinc-50 mb-12">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card group transition-transform duration-200 hover:translate-y-[-4px]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft-green text-accent-green">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.172 16.172a2 2 0 112.828 0l.708.708a2 2 0 01.413.627l1.2 2.4a.5.5 0 00.182.182l.4.2a1 1 0 00.75-.124l1.2-1.2a1 1 0 00.25-.66V10a2 2 0 00-2-2H9a2 2 0 00-2 2v1a2 2 0 002 2h1z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8V7a5 5 0 00-10 0v1"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text-primary dark:text-zinc-50 mb-3">
                AI Teacher
              </h3>
              <p className="text-text-secondary dark:text-zinc-400">
                Learn with simple explanations like a real teacher.
              </p>
            </div>
            <div className="card group transition-transform duration-200 hover:translate-y-[-4px]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft-blue text-accent-blue">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 2a9 9 0 0 1 9 9c0 2.32-.8 4.47-2.1 6.18l-.02.02a1 1 0 0 1-.18.15l-3.72 2.17a1 1 0 0 1-.49.13h-.02a1 1 0 0 1-.5-.13l-3.72-2.17a1 1 0 0 1-.18-.15l-.02-.02A9 9 0 0 1 3 11a9 9 0 0 1 9-9Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 17v.01M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text-primary dark:text-zinc-50 mb-3">
                Daily-Life Examples
              </h3>
              <p className="text-text-secondary dark:text-zinc-400">
                See how concepts apply in real-world situations.
              </p>
            </div>
            <div className="card group transition-transform duration-200 hover:translate-y-[-4px]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft-coral text-accent-coral">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.257v11.496m-3-3 3 3 3-3"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 2a9 9 0 100 18 9 9 0 000-18z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text-primary dark:text-zinc-50 mb-3">
                Interactive Quizzes
              </h3>
              <p className="text-text-secondary dark:text-zinc-400">
                Practice concepts through engaging quizzes.
              </p>
            </div>
            <div className="card group transition-transform duration-200 hover:translate-y-[-4px]">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft-lavender text-accent-lavender">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 19V6l12-3v13"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5v14m0 0l-5 5m5-5l5 5"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text-primary dark:text-zinc-50 mb-3">
                Progress Tracking
              </h3>
              <p className="text-text-secondary dark:text-zinc-400">
                Track your learning journey step by step.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 text-center bg-surface">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-text-primary dark:text-zinc-50 mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-lg text-text-secondary dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
            Sign in to continue your personalized learning journey.
          </p>
          <a
            href="/login"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-lg font-semibold text-white shadow-sm transition-all duration-200 hover:translate-y-[-1px] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Start Learning
          </a>
        </div>
      </section>
    </div>
  );
}
