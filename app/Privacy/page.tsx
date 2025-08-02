'use client';


export default function PrivacyPage() {
  return (
    <>
      <div className="min-h-screen bg-gray-50 px-6 py-12">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold text-purple-700 mb-6 text-center">Privacy Policy</h1>
          <p className="text-gray-600 mb-6 text-center">
            Last updated: August 1, 2025
          </p>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 mb-2">1. Introduction</h2>
            <p className="text-gray-700 text-base">
              At <strong>Webtech</strong>, we value your privacy. This Privacy Policy explains how we collect, use, and protect your personal information when you use our website and services.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 mb-2">2. Information We Collect</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Personal Information (name, email, phone number)</li>
              <li>Account credentials for login</li>
              <li>Event participation details</li>
              <li>Usage data (IP address, browser info, pages visited)</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 mb-2">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>To provide and manage your account</li>
              <li>To communicate updates, offers, or confirmations</li>
              <li>To improve our website, services, and user experience</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 mb-2">4. Sharing Your Data</h2>
            <p className="text-gray-700">
              We do not sell your data. We only share your information with:
            </p>
            <ul className="list-disc list-inside text-gray-700 mt-2 space-y-2">
              <li>Trusted third-party service providers (e.g. email, hosting)</li>
              <li>Legal authorities when required by law</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 mb-2">5. Your Rights</h2>
            <p className="text-gray-700 mb-2">You have the right to:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Access or update your data</li>
              <li>Request deletion of your data</li>
              <li>Withdraw your consent at any time</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 mb-2">6. Cookies</h2>
            <p className="text-gray-700">
              We use cookies to enhance your experience, track analytics, and manage session data. You can control cookie settings via your browser.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 mb-2">7. Data Security</h2>
            <p className="text-gray-700">
              We implement strict security measures to protect your data, including encryption and secure access protocols.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 mb-2">8. Changes to This Policy</h2>
            <p className="text-gray-700">
              We may update this Privacy Policy as needed. Updates will be posted here, and we recommend reviewing this page periodically.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold text-purple-600 mb-2">9. Contact Us</h2>
            <p className="text-gray-700">
              If you have any questions or concerns about our privacy practices, please contact us at <a href="mailto:privacy@webtech.com" className="text-purple-600 underline">privacy@webtech.com</a>.
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
