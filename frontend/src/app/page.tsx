export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-100 p-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold text-zinc-900">
          Expense AI
        </h1>

        <p className="mt-3 text-zinc-600">
          Smart expense tracking and investment insights platform. hello
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">
              Expense Tracking
            </h2>

            <p className="mt-2 text-sm text-zinc-600">
              Track and manage your daily expenses easily.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">
              AI Insights
            </h2>

            <p className="mt-2 text-sm text-zinc-600">
              Get smart financial suggestions using AI.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">
              Investments
            </h2>

            <p className="mt-2 text-sm text-zinc-600">
              Analyze and plan your investments effectively.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}