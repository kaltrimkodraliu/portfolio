export default function NotFound() {
  const home = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`;

  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>
        <a href={home}>Back to the portfolio</a>
      </p>
    </main>
  );
}
