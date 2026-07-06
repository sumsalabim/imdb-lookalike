export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted-foreground">
        <p>
          Data provided by{" "}
          <a
            href="https://www.omdbapi.com/"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            OMDb API
          </a>
          . Not affiliated with or endorsed by IMDb.
        </p>
      </div>
    </footer>
  );
}
