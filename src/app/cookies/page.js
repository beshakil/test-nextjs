export const metadata = {
  title: "Cookies Policy | Infinoz",
  description: "Understand how Infinoz uses cookies and similar technologies on our website.",
};

export default function CookiesPolicyPage() {
  return (
    <main className="container m-auto pt-32 px-6 md:px-12 lg:px-24 text-gray-200">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">Cookies Policy</h1>
      <p className="text-gray-400 mb-8">Last updated: September 29, 2025</p>

      <section className="space-y-6">
        <p>
          We use cookies and similar technologies to improve your browsing experience, analyze site traffic, and personalize content.
        </p>

        <h2 className="text-2xl font-semibold mt-8">What Are Cookies?</h2>
        <p>
          Cookies are small text files stored on your device that help websites function and collect information about usage.
        </p>

        <h2 className="text-2xl font-semibold mt-8">Types of Cookies We Use</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>Essential cookies for core functionality.</li>
          <li>Analytics cookies to understand how visitors use the site.</li>
          <li>Preference cookies to remember your settings.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">Managing Cookies</h2>
        <p>
          You can control cookies through your browser settings. Disabling cookies may affect site functionality.
        </p>

        <h2 className="text-2xl font-semibold mt-8">Contact</h2>
        <p>
          Questions? Email us at <a className="text-blue-400" href="mailto:hello@infinoz.com">hello@infinoz.com</a>.
        </p>
      </section>
    </main>
  );
}
