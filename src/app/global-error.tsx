'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ marginBottom: '1rem', fontSize: '2rem', fontWeight: 'bold' }}>Something went wrong!</h1>
            <button
              onClick={() => reset()}
              style={{
                borderRadius: '0.375rem',
                backgroundColor: '#2563eb',
                padding: '0.5rem 1rem',
                color: 'white',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
