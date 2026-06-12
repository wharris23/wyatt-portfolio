import { footer, personal } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line py-10 text-center">
      <p className="text-sm text-secondary">{footer.line}</p>
      <div className="mt-3 flex items-center justify-center gap-5 font-mono text-xs">
        <a
          href={personal.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary transition-colors hover:text-accent"
        >
          LinkedIn
        </a>
        <a
          href={personal.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary transition-colors hover:text-accent"
        >
          GitHub
        </a>
        <a
          href={`mailto:${personal.email}`}
          className="text-secondary transition-colors hover:text-accent"
        >
          Email
        </a>
      </div>
    </footer>
  );
}
