import "./site.css";

export default function NotFound() {
  return (
    <main className="site nf" id="main">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p className="muted" style={{ margin: 0, maxWidth: 520, fontSize: 18, lineHeight: 1.6 }}>
        Sorry, the page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <a className="btn btn-ac btn-lg" href="/" style={{ marginTop: 16 }}>
        ← Back to Home
      </a>
    </main>
  );
}
