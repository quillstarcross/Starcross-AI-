import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { generateMinutes } from "~/lib/minutes";

export const Route = createFileRoute("/meetings/new")({
  component: NewMeeting,
});

function NewMeeting() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !transcript.trim()) return;

    setLoading(true);
    setError("");

    try {
      const result = await generateMinutes({ data: { title: title.trim(), transcript_text: transcript.trim() } });
      if (result.error) {
        throw new Error(result.error);
      }
      navigate({ to: "/meetings/$id", params: { id: result.id } });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-dvh bg-gray-50/50 dark:bg-gray-950">
      {/* Navigation */}
      <Nav />

      <main className="mx-auto max-w-3xl px-6 pt-28 pb-16">
        <div className="mb-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M15 19l-7-7 7-7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
              />
            </svg>
            Back to dashboard
          </Link>
        </div>

        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            New Meeting
          </h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Paste your meeting transcript and Docket will generate polished
            minutes with action items.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-gray-900 dark:text-white"
            >
              Meeting Title
            </label>
            <input
              id="title"
              type="text"
              required
              placeholder="e.g. Sprint Planning — Week 42"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
              className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500 dark:focus:ring-indigo-900"
            />
          </div>

          <div>
            <label
              htmlFor="transcript"
              className="block text-sm font-semibold text-gray-900 dark:text-white"
            >
              Transcript Text
            </label>
            <textarea
              id="transcript"
              required
              rows={14}
              placeholder="Paste your meeting transcript here...&#10;&#10;Alice: Let's review the Q3 goals&#10;Bob: We hit 85% of our targets&#10;Alice: Great, let's set the priorities for Q4&#10;Bob: I'll follow up with the design team by Friday&#10;Carol: Action item: update the roadmap by next week"
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              disabled={loading}
              className="mt-1.5 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500 dark:focus:ring-indigo-900"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
              {error}
            </div>
          )}

          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <svg
                    className="h-4 w-4 animate-spin"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Generating Minutes...
                </>
              ) : (
                <>
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                  Generate Minutes
                </>
              )}
            </button>
            <Link
              to="/dashboard"
              className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              Cancel
            </Link>
          </div>
        </form>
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
            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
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