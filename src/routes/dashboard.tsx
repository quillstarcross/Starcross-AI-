import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

const DEMO_USER_ID = "00000000-0000-0000-0000-000000000001";

const getMeetings = createServerFn().handler(async () => {
  const client = sql();
  const rows = await client`
    select id, title, date, status, action_items, created_at
    from meetings
    where user_id = ${DEMO_USER_ID}
    order by date desc nulls last, created_at desc
  `;
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    date: r.date ? String(r.date) : null,
    status: r.status ?? "draft",
    actionItemCount: Array.isArray(r.action_items) ? r.action_items.length : 0,
    createdAt: String(r.created_at),
  }));
});

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
  loader: async () => getMeetings(),
});

function Dashboard() {
  const meetings = Route.useLoaderData();

  return (
    <div className="min-h-dvh bg-gray-50/50 dark:bg-gray-950">
      {/* Navigation */}
      <Nav />

      <main className="mx-auto max-w-5xl px-6 pt-28 pb-16">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              Dashboard
            </h1>
            <p className="mt-1 text-gray-600 dark:text-gray-400">
              Your meeting minutes, all in one place.
            </p>
          </div>
          <Link
            to="/meetings/new"
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 hover:shadow-md active:scale-[0.98]"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 4v16m8-8H4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
            New Meeting
          </Link>
        </div>

        {meetings.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900">
            <svg
              className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
              />
            </svg>
            <h2 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
              No meetings yet
            </h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Create your first meeting to generate AI-powered minutes.
            </p>
            <Link
              to="/meetings/new"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500"
            >
              Create a meeting
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {meetings.map((meeting) => (
              <Link
                key={meeting.id}
                to="/meetings/$id"
                params={{ id: meeting.id }}
                className="group block rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-indigo-100 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-900"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                      {meeting.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                      {meeting.date && (
                        <span className="flex items-center gap-1.5">
                          <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                            />
                          </svg>
                          {new Date(meeting.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <svg
                          className="h-4 w-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                          />
                        </svg>
                        {meeting.actionItemCount} action item
                        {meeting.actionItemCount !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                      meeting.status === "completed"
                        ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                        : meeting.status === "processing"
                          ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300"
                          : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                    }`}
                  >
                    {meeting.status.charAt(0).toUpperCase() +
                      meeting.status.slice(1)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

/* ─── Navigation ─────────────────────────────────── */

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            D
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            Docket
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/dashboard"
            className="text-sm font-medium text-indigo-600 dark:text-indigo-400"
          >
            Dashboard
          </Link>
          <Link
            to="/meetings/new"
            className="rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500"
          >
            New Meeting
          </Link>
        </div>
      </div>
    </header>
  );
}