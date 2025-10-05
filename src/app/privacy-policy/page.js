export const metadata = {
  title: "Privacy Policy | Infinoz",
  description: "Learn how Infinoz collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="container m-auto pt-32 px-6 md:px-12 lg:px-24 text-gray-200">
      <h1 className="text-3xl md:text-4xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-gray-400 mb-8">Last updated: September 29, 2025</p>

      <section className="space-y-6">
        <p>
          At Infinoz, we respect your privacy and are committed to protecting your personal data. This policy explains what information we collect, how we use it, and your rights.
        </p>

        <h2 className="text-2xl font-semibold mt-8">Information We Collect</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>Contact details such as name, email, and phone number.</li>
          <li>Usage data, analytics, and device information.</li>
          <li>Communications you send us (support, feedback).</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">How We Use Your Information</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>Provide and improve our services and website experience.</li>
          <li>Respond to inquiries and provide customer support.</li>
          <li>Send important updates and marketing (with your consent).</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">Data Sharing</h2>
        <p>
          We do not sell your personal information. We may share data with trusted service providers under strict confidentiality agreements to help us operate our services.
        </p>

        <h2 className="text-2xl font-semibold mt-8">Your Rights</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>Access, update, or delete your personal information.</li>
          <li>Opt out of marketing communications at any time.</li>
          <li>Request a copy of your data or restrict processing, subject to law.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8">Contact Us</h2>
        <p>
          For privacy questions, contact us at <a className="text-blue-400" href="mailto:hello@infinoz.com">hello@infinoz.com</a>.
        </p>
      </section>
    </main>
  );
}
