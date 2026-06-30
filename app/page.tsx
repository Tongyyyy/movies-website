import Link from "next/link";
import { readFileSync } from "fs";
import path from "path";

interface Movie {
  title: string;
  director: { name: string; region: string };
  year: number;
  genre: string[];
  rating: number;
  duration: number;
  region: string[];
  summary: string;
}

interface MoviesData {
  movies: Movie[];
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const filePath = path.join(process.cwd(), "data", "movies.json");
  const raw = readFileSync(filePath, "utf-8");
  const data: MoviesData = JSON.parse(raw);

  let movies = data.movies;

  if (q) {
    const keyword = q.toLowerCase();
    movies = movies.filter(
      (m) =>
        m.title.toLowerCase().includes(keyword) ||
        m.director.name.toLowerCase().includes(keyword) ||
        m.genre.some((g) => g.toLowerCase().includes(keyword))
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <header className="mb-16">
        <p className="mb-3 font-body text-xs font-medium uppercase tracking-[0.25em] text-cinema-gold">
          A Curated Collection
        </p>
        <h1 className="font-display text-5xl leading-tight text-cinema-text">
          Classic
          <br />
          Cinema
        </h1>
      </header>

      <form className="mb-14" method="get">
        <div className="relative">
          <input
            type="text"
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search by title, director, or genre..."
            className="w-full border-0 border-b border-cinema-border bg-transparent pb-4 pt-2 font-body text-base text-cinema-text outline-none transition-colors placeholder:text-cinema-muted focus:border-cinema-gold"
          />
          <svg
            className="pointer-events-none absolute right-0 top-2 h-5 w-5 text-cinema-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </form>

      {movies.length === 0 ? (
        <p className="py-16 text-center font-body text-cinema-muted">
          No films matching &ldquo;{q}&rdquo;
        </p>
      ) : (
        <ul className="space-y-0">
          {movies.map((movie, i) => (
            <li key={i}>
              <Link
                href={`/movie/${encodeURIComponent(movie.title)}`}
                className="group flex items-center gap-5 border-b border-cinema-border/60 py-5 transition-colors hover:border-cinema-gold/30"
              >
                <span className="w-8 flex-shrink-0 text-right font-body text-xs text-cinema-muted tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-display text-xl text-cinema-text transition-colors group-hover:text-cinema-gold">
                    {movie.title}
                  </h2>
                  <p className="mt-1 font-body text-sm text-cinema-muted">
                    {movie.director.name} &middot;{" "}
                    {movie.genre.slice(0, 2).join(" / ")}
                  </p>
                </div>
                <div className="flex flex-shrink-0 items-center gap-4">
                  <span className="font-body text-sm tabular-nums text-cinema-muted">
                    {movie.year}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-cinema-gold/10 font-body text-sm font-medium tabular-nums text-cinema-gold shadow-[0_0_20px_rgba(226,176,74,0.15)]">
                    {movie.rating}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
