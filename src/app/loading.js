export default function Loading() {
  // This file is rendered on the server during route transitions triggered by suspense/streaming.
  // Keep it minimal and stylistically similar to the client loader.
  return (
    <div className="ssr-loader">
      <div className="ssr-loader__inner">
        <div className="ssr-loader__spinner" />
        <div className="ssr-loader__msg">Welcome to Infinoz</div>
      </div>
    </div>
  );
}
