import Link from "next/link";
import { notFound } from "next/navigation";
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

function getMovie(title: string): Movie | undefined {
  const filePath = path.join(process.cwd(), "data", "movies.json");
  const raw = readFileSync(filePath, "utf-8");
  const data: MoviesData = JSON.parse(raw);
  return data.movies.find((m) => m.title === title);
}

export default async function MoviePage({
  params,
}: {
  params: Promise<{ title: string }>;
}) {
  const { title } = await params;
  const decodedTitle = decodeURIComponent(title);
  const movie = getMovie(decodedTitle);

  if (!movie) notFound();

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-2xl px-6 py-16">
        <Link
          href="/"
          className="mb-16 inline-flex items-center gap-2 font-body text-sm text-cinema-muted transition-colors hover:text-cinema-text"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back
        </Link>

        <article>
          <h1 className="font-display text-5xl leading-tight text-cinema-text">
            {movie.title}
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cinema-gold/10 font-body text-lg font-medium tabular-nums text-cinema-gold shadow-[0_0_24px_rgba(226,176,74,0.2)]">
              {movie.rating}
            </span>
            <div className="flex flex-wrap gap-2">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="rounded-full border border-cinema-gold/20 px-3 py-1 font-body text-xs text-cinema-gold"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-cinema-border pt-12">
            <div>
              <dt className="font-body text-xs font-medium uppercase tracking-wider text-cinema-muted">
                Year
              </dt>
              <dd className="mt-1 font-body text-lg text-cinema-text">
                {movie.year}
              </dd>
            </div>
            <div>
              <dt className="font-body text-xs font-medium uppercase tracking-wider text-cinema-muted">
                Duration
              </dt>
              <dd className="mt-1 font-body text-lg text-cinema-text">
                {movie.duration} min
              </dd>
            </div>
            <div>
              <dt className="font-body text-xs font-medium uppercase tracking-wider text-cinema-muted">
                Director
              </dt>
              <dd className="mt-1 font-body text-lg text-cinema-text">
                {movie.director.name}
                <span className="ml-2 text-sm text-cinema-muted">
                  {movie.director.region}
                </span>
              </dd>
            </div>
            <div>
              <dt className="font-body text-xs font-medium uppercase tracking-wider text-cinema-muted">
                Region
              </dt>
              <dd className="mt-1 font-body text-lg text-cinema-text">
                {movie.region.join(" / ")}
              </dd>
            </div>
          </dl>

          <div className="mt-12 border-t border-cinema-border pt-12">
            <h2 className="font-body text-xs font-medium uppercase tracking-wider text-cinema-muted">
              Synopsis
            </h2>
            <p className="mt-4 max-w-prose font-display text-lg leading-relaxed text-cinema-text">
              {movie.summary}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
