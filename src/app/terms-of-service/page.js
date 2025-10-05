export const metadata = {
  title: "Terms of Service | Infinoz",
  description: "Read the terms and conditions for using Infinoz services and website.",
};

export default function TermsOfServicePage() {
  return (
    <main className="container m-auto pt-32 px-6 md:px-12 lg:px-24 text-gray-200">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">Terms of Service</h1>
      <p className="text-gray-400 mb-8">Last updated: September 29, 2025</p>

      <section className="space-y-6">
        <p>
          By accessing or using Infinoz services, you agree to these terms. If you do not agree, please discontinue use.
        </p>

        <h2 className="text-2xl font-semibold mt-8">Use of Services</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>You must use our services in compliance with applicable laws.</li>
          <li>You are responsible for maintaining the confidentiality of your account.</li>
          <li>We may modify or discontinue features with notice where reasonable.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">Intellectual Property</h2>
        <p>
          All content, trademarks, and logos are the property of Infinoz or its licensors.
        </p>

        <h2 className="text-2xl font-semibold mt-8">Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, Infinoz will not be liable for indirect, incidental, or consequential damages.
        </p>

        <h2 className="text-2xl font-semibold mt-8">Contact</h2>
        <p>
          For questions about these terms, email <a className="text-blue-400" href="mailto:hello@infinoz.com">hello@infinoz.com</a>.
        </p>
      </section>
    </main>
  );
}
