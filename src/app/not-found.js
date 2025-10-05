import Link from "next/link";

export default function NotFound() {
  return (
    <div className="relative z-20"
      style={{
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
        marginTop: "5rem", // clear fixed header
      }}
    >
      <div>
        <div style={{ fontSize: "4rem", fontWeight: 800, lineHeight: 1 }}>404</div>
        <h1 style={{ marginTop: "0.5rem", fontSize: "1.75rem", fontWeight: 700 }}>
          Page not found
        </h1>
        <p className="text-gray-300" style={{ marginTop: "0.75rem", maxWidth: 560 }}>
          Sorry, the page you’re looking for doesn’t exist or may have been moved.
        </p>

        <div style={{ marginTop: "1.5rem", display: "inline-flex", gap: "0.75rem" }}>
          <Link
            href="/"
            style={{
              padding: "0.625rem 1rem",
              borderRadius: 8,
              background: "#111827",
              color: "white",
              textDecoration: "none",
              fontWeight: 600,
              display: "inline-block",
            }}
          >
            Go back home
          </Link>
          <Link
            href="/"
            style={{
              padding: "0.625rem 1rem",
              borderRadius: 8,
              border: "1px solid #d1d5db",
              color: "#111827",
              textDecoration: "none",
              fontWeight: 600,
              display: "inline-block",
              background: "white",
            }}
          >
            Report an issue
          </Link>
        </div>
      </div>
    </div>
  );
}
